import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import UserDashboard from '@/components/dashboard/UserDashboard';
import LawyerDashboard from '@/components/dashboard/LawyerDashboard';
import AIChat from '@/components/dashboard/components/AIChat';
import DocumentUpload from '@/components/dashboard/components/DocumentUpload';
import GovernmentSchemes from '@/components/dashboard/components/GovernmentSchemes';
import LawyerFinder from '@/components/dashboard/components/LawyerFinder';

const Dashboard = () => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return <Navigate to="/auth" replace />;
  }

  const DashboardContent = profile.role === 'lawyer' ? LawyerDashboard : UserDashboard;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/documents" replace />} />
      <Route path="/profile" element={<DashboardContent />} />
      <Route path="/documents" element={<DocumentUpload />} />
      <Route path="/ai-chat" element={<AIChat />} />
      <Route path="/schemes" element={<GovernmentSchemes />} />
      <Route path="/lawyers" element={<LawyerFinder />} />
      <Route path="*" element={<Navigate to="/dashboard/documents" replace />} />
    </Routes>
  );
};

export default Dashboard;