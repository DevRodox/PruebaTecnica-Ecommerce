import type { Product, Category, ProductFilters } from '../../../shared/types';

export interface ProductsState {
  products: Product[];
  categories: Category[];
  currentProduct: Product | null;
  filters: ProductFilters;
  loading: boolean;
  error: string | null;
  pagination: {
    currentPage: number;
    totalPages: number;
    total: number;
    limit: number;
  };
}

export interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export interface ProductFiltersProps {
  filters: ProductFilters;
  categories: Category[];
  onFiltersChange: (filters: ProductFilters) => void;
  onClearFilters: () => void;
}

export interface ProductListProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  onAddToCart?: (product: Product) => void;
}

export type { Product, Category, ProductFilters };