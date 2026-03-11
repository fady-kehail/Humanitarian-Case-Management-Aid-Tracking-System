import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MainLayout } from './components/MainLayout';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { BeneficiariesPage } from './pages/BeneficiariesPage';
import { CasesPage } from './pages/CasesPage';
import { AidPage } from './pages/AidPage';
import { AuditLogsPage } from './pages/AuditLogsPage';
import { UserAdminPage } from './pages/UserAdminPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={<MainLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="beneficiaries" element={<BeneficiariesPage />} />
            <Route path="cases" element={<CasesPage />} />
            <Route path="aid" element={<AidPage />} />
            <Route path="audit" element={<AuditLogsPage />} />
            <Route path="admin" element={<UserAdminPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
