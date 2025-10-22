import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, FileText, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import DashboardLayout from '../DashboardLayout';

const DocumentUpload = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [summary, setSummary] = useState<string>('');
  const [displayedSummary, setDisplayedSummary] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);

  // Typing effect for summary display
  useEffect(() => {
    if (summary && summary !== displayedSummary) {
      setIsTyping(true);
      setDisplayedSummary('');
      
      let index = 0;
      const timer = setInterval(() => {
        if (index < summary.length) {
          setDisplayedSummary((prev) => prev + summary[index]);
          index++;
        } else {
          setIsTyping(false);
          clearInterval(timer);
        }
      }, 20); // Adjust speed here (lower = faster)

      return () => clearInterval(timer);
    }
  }, [summary]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = [
        'application/pdf', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword' // for older .doc files
      ];
      if (!validTypes.includes(file.type)) {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF, DOC, or DOCX file.",
          variant: "destructive"
        });
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) { // Reduced to 5MB limit for API stability
        toast({
          title: "File Too Large",
          description: "Please upload a file smaller than 5MB for optimal processing.",
          variant: "destructive"
        });
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        // Remove the data URL prefix (e.g., "data:application/pdf;base64,")
        const base64Data = base64String.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  const handleUpload = async () => {
    if (!selectedFile || !user) return;

    setUploading(true);
    try {
      // Convert file to base64
      const base64Data = await convertFileToBase64(selectedFile);
      
      console.log('Uploading file:', selectedFile.name, 'Size:', selectedFile.size, 'Base64 length:', base64Data.length);

      // Call your local FastAPI server
      const response = await fetch('http://localhost:8001/summarize', {
        method: 'POST',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          pdf_content: base64Data,
          file_name: selectedFile.name,
          file_type: selectedFile.type
        })
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`API request failed: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const result = await response.json();
      console.log('API Response:', result);
      
      // Handle the response based on your API's response format
      const summaryText = result.summary || result.result || result.data || result.message || "Document processed successfully.";
      setSummary(summaryText);

      toast({
        title: "Document Processed",
        description: "Your document has been analyzed and summarized.",
      });

      // Clear the selected file after successful processing
      setSelectedFile(null);

    } catch (error: any) {
      console.error('Upload error:', error);
      
      // More detailed error handling
      let errorMessage = "Failed to process document. Please try again.";
      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        errorMessage = "Network error. Please check your internet connection and try again.";
      } else if (error.message.includes('400')) {
        errorMessage = "Invalid file format or corrupted file. Please try a different PDF.";
      } else if (error.message.includes('500')) {
        errorMessage = "Server error. The document might be too large or complex. Please try a smaller PDF.";
      } else if (error.message.includes('413')) {
        errorMessage = "File too large. Please try a smaller document.";
      } else if (error.message.includes('timeout')) {
        errorMessage = "Request timed out. Please try again with a smaller document.";
      }
      
      toast({
        title: "Processing Failed",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <DashboardLayout title="Document Upload" description="Upload and analyze your legal documents for quick summaries and insights">
      <div className="space-y-6">
        {/* Upload Section */}
        <Card className="border-dashed border-2 border-border/50">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <h3 className="text-lg font-semibold mb-2">Upload Legal Document</h3>
              <p className="text-muted-foreground mb-4">
                Supported formats: PDF, DOCX (Max 5MB)
              </p>
              <Input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileSelect}
                className="max-w-sm mx-auto"
              />
            </div>
            {selectedFile && (
              <div className="mt-4">
                <p className="text-sm text-muted-foreground mb-2">
                  Selected: {selectedFile.name}
                </p>
                <Button 
                  onClick={handleUpload} 
                  disabled={uploading}
                  className="w-full max-w-sm"
                >
                  {uploading ? (
                    <>
                      <Loader className="h-4 w-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload & Summarize
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Summary Display */}
      {(summary || isTyping) && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
              <div className="flex-1">
                <h4 className="font-medium mb-2">Document Summary</h4>
                <div className="p-4 bg-muted rounded-lg prose prose-sm max-w-none text-sm text-muted-foreground">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {displayedSummary}
                  </ReactMarkdown>
                  {isTyping && (
                    <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse">|</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
      </div>
    </DashboardLayout>
  );
};

export default DocumentUpload;