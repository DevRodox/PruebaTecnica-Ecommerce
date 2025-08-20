import { useLocation } from 'react-router';
import { LoginForm } from '../../feaures/auth/components/LoginForm/LoginForm';

interface LocationState {
  from?: string;
}

export const LoginPage: React.FC = () => {
  const location = useLocation();
  
  const from = (location.state as unknown as LocationState)?.from || '/';

  return (
    <div className="min-h-screen bg-gray-50">
      <LoginForm redirectTo={from} />
    </div>
  );
};