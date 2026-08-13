import React, { useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { useAuthStore } from '../../../../auth/application/service/useAuthStore';

export const MainLayout: React.FC = () => {
  const { isAuthenticated, checkAuthSession } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      checkAuthSession();
    }
  }, [isAuthenticated, checkAuthSession]);

  // Protect the routes
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }


  return (
    <div className="flex min-h-screen bg-slate-900 text-slate-50">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
