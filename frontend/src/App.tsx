import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import { useAuthStore } from './auth/application/service/useAuthStore';
import { LoginPage } from './auth/adapter/in/ui/LoginPage';

import { MainLayout } from './layout/adapter/in/ui/MainLayout';
import { UsersView } from './users/adapter/in/ui/UsersView';
import { SetupAccountForm } from './users/adapter/in/ui/SetupAccountForm';

function App() {
  const role = useAuthStore((state) => state.role);
  
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/setup-account" element={<SetupAccountForm />} />
          <Route path="/*" element={<MainLayout />}>
            {/* Define sub-routes here later. For now we just render a placeholder for the index */}
            <Route index element={<div className="p-8 rounded-2xl bg-slate-800/70 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"><h2>Bienvenido a TCP Sentinel II</h2><p>Selecciona una opción del menú lateral.</p></div>} />
            <Route path="users" element={role === 'ADMINISTRADOR' ? <UsersView /> : <div className="p-8 rounded-2xl bg-red-900/50 backdrop-blur-md border border-red-500/50 text-white"><h2>Acceso Denegado</h2><p>No tienes permisos para ver este módulo.</p></div>} />
          </Route>
        </Routes>
      </BrowserRouter>
  );
}

export default App;
