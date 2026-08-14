import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import { useAuthStore } from './features/auth/application/service/useAuthStore';
import { LoginPage } from './features/auth/adapter/in/ui/LoginPage';

import { MainLayout } from './features/layout/adapter/in/ui/MainLayout';
import { UsersPage } from './features/users/adapter/in/ui/pages/UsersPage';
import { SetupAccountForm } from './features/users/adapter/in/ui/components/SetupAccountForm';
import { AuxiliariesPage } from './features/auxiliary/adapter/in/ui/pages/AuxiliariesPage';
import { PlcListPage } from './features/plc-management/adapter/in/pages/PlcListPage';
import { TestConfigListPage } from './features/test-config-management/adapter/in/pages/TestConfigListPage';
import { TestExecutionPage } from './features/test-execution/adapter/in/pages/TestExecutionPage';
import { TestExecutionHistoryPage } from './features/test-execution-history/adapter/in/pages/TestExecutionHistoryPage';

function App() {
  const role = useAuthStore((state) => state.role);
  
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/setup-account" element={<SetupAccountForm />} />
          <Route path="/*" element={<MainLayout />}>
            {/* Define sub-routes here later. For now we just render a placeholder for the index */}
            <Route index element={<div className="p-8 rounded-2xl bg-slate-800/70 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"><h2>Bienvenido a TCP Sentinel</h2><p>Selecciona una opción del menú lateral.</p></div>} />
            <Route path="test-execution" element={<TestExecutionPage />} />
            <Route path="history" element={<TestExecutionHistoryPage />} />
            <Route path="users" element={role === 'ADMINISTRADOR' ? <UsersPage /> : <div className="p-8 rounded-2xl bg-red-900/50 backdrop-blur-md border border-red-500/50 text-white"><h2>Acceso Denegado</h2><p>No tienes permisos para ver este módulo.</p></div>} />
            <Route path="auxiliaries" element={<AuxiliariesPage />} />
            <Route path="admin/plcs" element={role === 'ADMINISTRADOR' ? <PlcListPage /> : <div className="p-8 rounded-2xl bg-red-900/50 backdrop-blur-md border border-red-500/50 text-white"><h2>Acceso Denegado</h2><p>No tienes permisos para ver este módulo.</p></div>} />
            <Route path="admin/test-config" element={role === 'ADMINISTRADOR' ? <TestConfigListPage /> : <div className="p-8 rounded-2xl bg-red-900/50 backdrop-blur-md border border-red-500/50 text-white"><h2>Acceso Denegado</h2><p>No tienes permisos para ver este módulo.</p></div>} />
          </Route>
        </Routes>
      </BrowserRouter>
  );
}


export default App;
