import React, { useEffect, useState, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Inicio from './views/Inicio/Inicio';
import Personas from './views/Personas/Personas';
import TodosRegistros from './views/Registros/TodosRegistros/TodosRegistros';
import NuevoRegistro from './views/Registros/NuevoRegistro/NuevoRegistro';
import { ToastProvider, useToast } from './components/notification/ToastContext';
import { LayoutProvider, useLayout } from './context/LayoutContext';
import Button from './components/boton/Button';

const RouteGuard = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('lock_token');
      if (!token && location.pathname !== '/new-register') {
        navigate('/new-register', { replace: true });
      }
    };

    checkToken();
    const interval = setInterval(checkToken, 1000);
    window.addEventListener('storage', checkToken);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', checkToken);
    };
  }, [location.pathname, navigate]);

  return children;
};

const ResponsiveGuard = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobileOrTablet } = useLayout();
  const { addToast } = useToast();
  const hasNotifiedRef = useRef(false);

  const isRestrictedRoute = location.pathname !== '/new-register' && location.pathname !== '/';

  useEffect(() => {
    if (isMobileOrTablet && isRestrictedRoute) {
      if (!hasNotifiedRef.current) {
        addToast({ tipo: 'warning', titulo: 'Acceso Restringido', detalle: 'No es posible entrar a modo admin en móvil o tablet.' });
        hasNotifiedRef.current = true;
      }
    } else {
      hasNotifiedRef.current = false;
    }
  }, [isMobileOrTablet, isRestrictedRoute, addToast]);

  if (isMobileOrTablet && isRestrictedRoute) {
    return (
      <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
        <div style={{ filter: 'blur(8px)', pointerEvents: 'none', width: '100%', height: '100%' }}>
          {children}
        </div>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(18, 20, 23, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, color: 'var(--dark-color)', padding: '24px', textAlign: 'center' }}>
          <div style={{ backgroundColor: 'var(--secondary-color)', padding: '32px', borderRadius: '12px', border: '1px solid var(--quaternary-color)', maxWidth: '400px' }}>
            <i className='bx bx-devices' style={{ fontSize: '48px', color: 'var(--primary-color)', marginBottom: '16px' }}></i>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px' }}>Modo Administrador No Disponible</h2>
            <p style={{ fontSize: '14px', color: 'var(--tertiary-color)', marginBottom: '24px' }}>
              No está disponible en esta versión de pantalla. Ajustar o agrandar la ventana para acceder al panel.
            </p>
            <Button variant="primary" onClick={() => navigate('/new-register')}>
              Volver al Biométrico
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

const App = () => {
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <ToastProvider>
      <LayoutProvider>
        <BrowserRouter>
          <RouteGuard>
            <ResponsiveGuard>
              <Routes>
                <Route path="/home" element={<Inicio />} />
                <Route path="/people" element={<Personas />} />
                <Route path="/all-records" element={<TodosRegistros />} />
                <Route path="/new-register" element={<NuevoRegistro />} />
                <Route path="*" element={<Navigate to={localStorage.getItem('lock_token') ? "/all-records" : "/new-register"} replace />} />
              </Routes>
            </ResponsiveGuard>
          </RouteGuard>
        </BrowserRouter>
      </LayoutProvider>
    </ToastProvider>
  );
};

export default App;
