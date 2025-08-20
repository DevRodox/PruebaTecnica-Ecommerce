import { Link } from 'react-router';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '../../shared/components/Button/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md w-full text-center px-4">
        <div className="mb-8">
          <div className="text-9xl font-bold text-primary-600 mb-4">404</div>
          <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
            <Search className="w-12 h-12 text-primary-600" />
          </div>
        </div>

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Página no encontrada
          </h1>
          <p className="text-gray-600 mb-6">
            Lo sentimos, la página que buscas no existe o ha sido movida.
            Verifica la URL o regresa al inicio.
          </p>
        </div>

        <div className="space-y-4">
          <Link to="/" className="block">
            <Button className="w-full" size="lg">
              <Home className="w-5 h-5 mr-2" />
              Ir al inicio
            </Button>
          </Link>
          
          <Link to="/products" className="block">
            <Button variant="outline" className="w-full" size="lg">
              <Search className="w-5 h-5 mr-2" />
              Explorar productos
            </Button>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full flex items-center justify-center px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver atrás
          </button>
        </div>

        <div className="mt-8 text-sm text-gray-500">
          <p>¿Necesitas ayuda? Contáctanos:</p>
          <a 
            href="mailto:support@ecommerceapp.com"
            className="text-primary-600 hover:text-primary-700 underline"
          >
            support@ecommerceapp.com
          </a>
        </div>
      </div>
    </div>
  );
};