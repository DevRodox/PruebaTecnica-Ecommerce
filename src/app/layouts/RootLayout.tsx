import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { Header } from '../../feaures/layout/components/Header/Header';
import { useAuth } from '../../feaures/auth/hooks/useAuth';

export const RootLayout: React.FC = () => {
  const { checkAuthStatus } = useAuth();

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Outlet />
      </main>
      
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-400">
              © Prueba técnica de Frontend
            </p>
            <p className="text-sm text-gray-500 mt-2">
              SatoriTech
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};