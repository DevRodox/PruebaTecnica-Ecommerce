import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import { ProductsContainer } from '../../feaures/products/components/ProductsContainer/ProductsContainer';
import { useCart } from '../../feaures/cart/hooks/useCart';
import { useProducts } from '../../feaures/products/hooks/useProducts';
import type { Product, ProductFilters } from '../../shared/types';

export const ProductsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { updateFilters } = useProducts();

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const brand = searchParams.get('brand');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    const urlFilters: Partial<ProductFilters> = {};
    
    if (category) urlFilters.category = category;
    if (search) urlFilters.search = search;
    if (brand) urlFilters.brand = brand;
    if (minPrice) urlFilters.minPrice = Number(minPrice);
    if (maxPrice) urlFilters.maxPrice = Number(maxPrice);

    if (Object.keys(urlFilters).length > 0) {
      updateFilters(urlFilters);
    }
  }, [searchParams, updateFilters]);

  const handleAddToCart = async (product: Product) => {
    const success = await addToCart(product, 1);
    
    if (success) {
      console.log(`${product.name} agregado al carrito`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <ProductsContainer onAddToCart={handleAddToCart} />
    </div>
  );
};