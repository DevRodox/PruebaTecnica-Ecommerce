import { AlertCircle } from 'lucide-react';
import { ProductCard } from '../ProductCard/ProductCard';
import { Loading } from '../../../../shared/components/Loading/Loading';
import type { ProductListProps } from '../../types';

export const ProductList: React.FC<ProductListProps> = ({
  products,
  loading,
  error,
  onAddToCart,
}) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loading size="lg" text="Cargando productos..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Error al cargar productos
        </h3>
        <p className="text-gray-600 text-center max-w-md">
          {error}
        </p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl">📦</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No se encontraron productos
        </h3>
        <p className="text-gray-600 text-center max-w-md">
          No hay productos que coincidan con tus criterios de búsqueda.
          Intenta ajustar los filtros.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onViewDetails={(product) => {
            console.log('Ver detalles de:', product.name);
          }}
        />
      ))}
    </div>
  );
};