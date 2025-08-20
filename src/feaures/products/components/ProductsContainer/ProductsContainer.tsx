import { useEffect, useMemo } from 'react';
import { ProductList } from '../ProductList/ProductList';
import { ProductFilters } from '../ProductFilters/ProductFilters';
import { Pagination } from '../Pagination/Pagination';
import { useProducts } from '../../hooks/useProducts';
import type { Product } from '../../../../shared/types';

interface ProductsContainerProps {
  onAddToCart?: (product: Product) => void;
}

export const ProductsContainer: React.FC<ProductsContainerProps> = ({
  onAddToCart,
}) => {
  const {
    products,
    categories,
    filters,
    loading,
    error,
    pagination,
    loadProducts,
    updateFilters,
    resetFilters,
    changePage,
  } = useProducts();

  const filtersKey = useMemo(() => {
    return JSON.stringify(filters);
  }, [filters]);

  useEffect(() => {
    loadProducts();
  }, [filtersKey, loadProducts]);

  const handleFiltersChange = (newFilters: typeof filters) => {
    updateFilters(newFilters);
  };

  const handlePageChange = (page: number) => {
    changePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    onAddToCart?.(product);
    console.log('Producto agregado al carrito:', product.name);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Catálogo de Productos
        </h1>
        <p className="text-gray-600">
          Descubre nuestra amplia selección de productos de calidad
        </p>
      </div>

      <ProductFilters
        filters={filters}
        categories={categories}
        onFiltersChange={handleFiltersChange}
        onClearFilters={resetFilters}
      />

      {!loading && !error && (
        <div className="mb-6">
          <p className="text-sm text-gray-600">
            {pagination.total === 0
              ? 'No se encontraron productos'
              : `${pagination.total} producto${pagination.total !== 1 ? 's' : ''} encontrado${pagination.total !== 1 ? 's' : ''}`
            }
          </p>
        </div>
      )}

      <ProductList
        products={products}
        loading={loading}
        error={error}
        onAddToCart={handleAddToCart}
      />

      {!loading && !error && pagination.totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            total={pagination.total}
            limit={pagination.limit}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
};