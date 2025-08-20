import { useState, useEffect } from 'react';
import { Navigate } from 'react-router';
import { Button } from '../../../../shared/components/Button/Button';
import { Input } from '../../../../shared/components/Input/Input';
import { Loading } from '../../../../shared/components/Loading/Loading';
import { Card } from '../../../../shared/components/Card/Card';
import { useAuth } from '../../hooks/useAuth';
import { isValidEmail, isValidPassword } from '../../../../shared/utils';

interface LoginFormProps {
  redirectTo?: string;
}

export const LoginForm: React.FC<LoginFormProps> = ({ redirectTo = '/' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const { login, loading, error, isAuthenticated, clearError } = useAuth();

  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [email, password, error, clearError]);

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const validateForm = (): boolean => {
    let isValid = true;

    if (!email) {
      setEmailError('El email es requerido');
      isValid = false;
    } else if (!isValidEmail(email)) {
      setEmailError('Ingresa un email válido');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('La contraseña es requerida');
      isValid = false;
    } else if (!isValidPassword(password)) {
      setPasswordError('La contraseña debe tener al menos 6 caracteres');
      isValid = false;
    } else {
      setPasswordError('');
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const success = await login({ email, password });
    
    if (!success) {
      setPassword(''); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Iniciar Sesión
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ingresa a tu cuenta
          </p>
        </div>

        <Card className="mt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
                <p className="text-sm">{error}</p>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="mt-1">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                  ariaLabel="Ingresa tu email"
                  ariaDescribedby={emailError ? 'email-error' : undefined}
                />
                {emailError && (
                  <p id="email-error" className="mt-1 text-sm text-red-600">
                    {emailError}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Contraseña
              </label>
              <div className="mt-1">
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  required
                  ariaLabel="Ingresa tu contraseña"
                  ariaDescribedby={passwordError ? 'password-error' : undefined}
                />
                {passwordError && (
                  <p id="password-error" className="mt-1 text-sm text-red-600">
                    {passwordError}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full"
                size="lg"
                ariaLabel="Iniciar sesión"
              >
                {loading ? <Loading size="sm" text="" /> : 'Iniciar Sesión'}
              </Button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Usuarios de prueba:
              </p>
              <div className="mt-2 space-y-1 text-xs text-gray-500">
                <p>Admin: admin@test.com / 123456</p>
                <p>Usuario: user@test.com / 123456</p>
              </div>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};