
import { apiClient } from '../../../shared/services/apiClient';
import type { Product, Category, ProductFilters } from '../../../shared/types';

export const productsService = {
  getProducts: async (filters: ProductFilters = {}): Promise<{
    products: Product[];
    total: number;
    page: number;
    totalPages: number;
  }> => {
    try {
      const {
        category,
        brand,
        minPrice,
        maxPrice,
        search,
        sortBy = 'name',
        sortOrder = 'asc',
        page = 1,
        limit = 12
      } = filters;

      const params = new URLSearchParams();
      
      if (category) params.append('category', category);
      if (brand) params.append('brand', brand);
      if (search) params.append('q', search);
      params.append('_sort', sortBy);
      params.append('_order', sortOrder);
      params.append('_page', page.toString());
      params.append('_limit', limit.toString());

      const url = `/products?${params.toString()}`;

      const response = await fetch(`http://localhost:3001${url}`);
      const products = await response.json();
      const total = parseInt(response.headers.get('X-Total-Count') || '0');

      let filteredProducts = products;
      if (minPrice !== undefined || maxPrice !== undefined) {
        filteredProducts = products.filter((product: Product) => {
          if (minPrice !== undefined && product.price < minPrice) return false;
          if (maxPrice !== undefined && product.price > maxPrice) return false;
          return true;
        });
      }

      return {
        products: filteredProducts,
        total: total, 
        page,
        totalPages: Math.ceil(total / limit)
      };
    } catch (error) {
      console.log(error);
      throw new Error('Error al obtener productos');
    }
  },

  getProductById: async (id: number): Promise<Product> => {
    try {
      const product = await apiClient.get<Product>(`/products/${id}`);
      return product;
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener el producto');
    }
  },

  getCategories: async (): Promise<Category[]> => {
    try {
      const categories = await apiClient.get<Category[]>('/categories');
      return categories;
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener categorías');
    }
  },

  getRelatedProducts: async (productId: number, categoryId: string): Promise<Product[]> => {
    try {
      const products = await apiClient.get<Product[]>(`/products?category=${categoryId}&_limit=4`);
      return products.filter(product => product.id !== productId);
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener productos relacionados');
    }
  },

  searchProducts: async (query: string): Promise<Product[]> => {
    try {
      const products = await apiClient.get<Product[]>(`/products?q=${encodeURIComponent(query)}`);
      return products;
    } catch (error) {
      console.error(error);
      throw new Error('Error al buscar productos');
    }
  },

  getBrands: async (): Promise<string[]> => {
    try {
      const products = await apiClient.get<Product[]>('/products');
      const brands = [...new Set(products.map(product => product.brand))];
      return brands.sort();
    } catch (error) {
      console.error(error);
      throw new Error('Error al obtener marcas');
    }
  },
};