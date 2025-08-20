import { useNavigate } from 'react-router';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Card } from '../../../../shared/components/Card/Card';
import { Button } from '../../../../shared/components/Button/Button';
import type { ProductCardProps } from '../../types';
import { formatCurrency, truncateText } from '../../../../shared/utils';
import { useAuth } from '../../../auth/hooks/useAuth';

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
}) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    onAddToCart?.(product);
  };

  const handleViewDetails = () => {
    navigate(`/products/${product.id}`);
  };

  const isOutOfStock = product.stock === 0;

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
      <div className="relative aspect-square rounded-lg overflow-hidden mb-4 cursor-pointer" onClick={handleViewDetails}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Agotado</span>
          </div>
        )}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
            Últimas {product.stock} unidades
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <span className="capitalize">{product.category}</span>
          <span>{product.brand}</span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-2 min-h-[2.5rem] flex items-center cursor-pointer hover:text-primary-600 transition-colors" onClick={handleViewDetails}>
          {truncateText(product.name, 50)}
        </h3>

        <p className="text-gray-600 text-sm mb-3 flex-1">
          {truncateText(product.description, 80)}
        </p>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">
            {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <span className="text-2xl font-bold text-primary-600">
            {formatCurrency(product.price)}
          </span>
          <span className="text-sm text-gray-500">
            Stock: {product.stock}
          </span>
        </div>

        <div className="flex gap-2 mt-auto">
          <Button
            onClick={handleViewDetails}
            variant="outline"
            size="sm"
            className="flex-1"
            ariaLabel={`Ver detalles de ${product.name}`}
          >
            <Eye className="w-4 h-4 mr-2" />
            Ver
          </Button>
          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            size="sm"
            className="flex-1"
            ariaLabel={`Agregar ${product.name} al carrito`}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {isOutOfStock ? 'Agotado' : isAuthenticated ? 'Agregar' : 'Iniciar Sesión'}
          </Button>
        </div>
      </div>
    </Card>
  );
};