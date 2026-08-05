import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import { AuthProvider } from './auth/application/AuthContext';
import { LoginPage } from './auth/adapter/in/ui/LoginPage';

import { MainLayout } from './layout/adapter/in/ui/MainLayout';
import { UsersView } from './users/adapter/in/ui/UsersView';
import { SetupAccountForm } from './users/adapter/in/ui/SetupAccountForm';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/setup-account" element={<SetupAccountForm />} />
          <Route path="/*" element={<MainLayout />}>
            {/* Define sub-routes here later. For now we just render a placeholder for the index */}
            <Route index element={<div className="p-8 rounded-2xl bg-slate-800/70 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"><h2>Bienvenido a TCP Sentinel II</h2><p>Selecciona una opción del menú lateral.</p></div>} />
            <Route path="users" element={<UsersView />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
