import { Link } from 'react-router';
import { ShoppingCart, Store } from 'lucide-react';
import { Button } from '../../../../shared/components/Button/Button';
import { UserMenu } from '../../../auth/components/UserMenu/UserMenu';
import { useAuth } from '../../../auth/hooks/useAuth';
import { useCart } from '../../../cart/hooks/useCart';

export const Header: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors"
              aria-label="Ir al inicio"
            >
              <Store className="w-8 h-8" />
              <span className="text-xl font-bold">EcommerceApp</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/products"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Productos
            </Link>
            <Link
              to="/categories"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Categorías
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-primary-600 transition-colors"
              aria-label="Ver carrito"
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Iniciar Sesión
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      <nav className="md:hidden border-t border-gray-200">
        <div className="px-4 py-3 space-y-1">
          <Link
            to="/products"
            className="block px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md transition-colors"
          >
            Productos
          </Link>
          <Link
            to="/categories"
            className="block px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-md transition-colors"
          >
            Categorías
          </Link>
        </div>
      </nav>
    </header>
  );
};