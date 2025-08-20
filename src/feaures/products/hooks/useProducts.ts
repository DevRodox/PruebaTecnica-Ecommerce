import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import {
  fetchProducts,
  fetchProductById,
  fetchCategories,
  searchProducts,
  setFilters,
  clearFilters,
  setCurrentProduct,
  clearError,
  setPage,
} from '../store/productsSlice';
import type { ProductFilters } from '../../../shared/types';

export const useProducts = () => {
  const dispatch = useAppDispatch();
  const {
    products,
    categories,
    currentProduct,
    filters,
    loading,
    error,
    pagination,
  } = useAppSelector((state) => state.products);

  const loadProducts = useCallback(
    (productFilters?: ProductFilters) => {
      const filtersToUse = productFilters || filters;
      dispatch(fetchProducts(filtersToUse));
    },
    [dispatch] 
  );

  const loadProductById = useCallback(
    (id: number) => {
      dispatch(fetchProductById(id));
    },
    [dispatch]
  );

  const loadCategories = useCallback(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const searchProductsAction = useCallback(
    (query: string) => {
      dispatch(searchProducts(query));
    },
    [dispatch]
  );

  const updateFilters = useCallback(
    (newFilters: ProductFilters) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  const resetFilters = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  const changePage = useCallback(
    (page: number) => {
      dispatch(setPage(page));
    },
    [dispatch]
  );

  const clearCurrentProduct = useCallback(() => {
    dispatch(setCurrentProduct(null));
  }, [dispatch]);

  const clearProductsError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  useEffect(() => {
    if (categories.length === 0) {
      loadCategories();
    }
  }, [categories.length, loadCategories]);

  return {
    products,
    categories,
    currentProduct,
    filters,
    loading,
    error,
    pagination,

    loadProducts,
    loadProductById,
    loadCategories,
    searchProducts: searchProductsAction,
    updateFilters,
    resetFilters,
    changePage,
    clearCurrentProduct,
    clearError: clearProductsError,
  };
};