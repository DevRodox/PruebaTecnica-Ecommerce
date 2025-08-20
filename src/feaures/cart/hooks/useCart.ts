import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import {
  loadCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
  clearError,
  syncCart,
  transferGuestCart,
} from '../store/cartSlice';
import type { Product } from '../../../shared/types';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const { items, total, itemCount, loading, error } = useAppSelector(
    (state) => state.cart
  );
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const userId = user?.id;

  useEffect(() => {
    dispatch(loadCart(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    if (isAuthenticated && userId) {
      dispatch(transferGuestCart(userId));
    }
  }, [isAuthenticated, userId, dispatch]);

  const addProductToCart = useCallback(
    async (product: Product, quantity = 1) => {
      if (!isAuthenticated) {
        throw new Error('Debes iniciar sesión para agregar productos al carrito');
      }

      const result = await dispatch(addToCart({ product, quantity, userId }));
      return result.type === 'cart/addToCart/fulfilled';
    },
    [dispatch, userId, isAuthenticated]
  );

  const updateProductQuantity = useCallback(
    async (productId: number, quantity: number) => {
      if (!isAuthenticated) {
        throw new Error('Debes iniciar sesión para modificar el carrito');
      }

      const result = await dispatch(updateQuantity({ productId, quantity, userId }));
      return result.type === 'cart/updateQuantity/fulfilled';
    },
    [dispatch, userId, isAuthenticated]
  );

  const removeProduct = useCallback(
    async (productId: number) => {
      if (!isAuthenticated) {
        throw new Error('Debes iniciar sesión para modificar el carrito');
      }

      const result = await dispatch(removeFromCart({ productId, userId }));
      return result.type === 'cart/removeFromCart/fulfilled';
    },
    [dispatch, userId, isAuthenticated]
  );

  const clearCartItems = useCallback(async () => {
    if (!isAuthenticated) {
      throw new Error('Debes iniciar sesión para limpiar el carrito');
    }

    const result = await dispatch(clearCart(userId));
    return result.type === 'cart/clearCart/fulfilled';
  }, [dispatch, userId, isAuthenticated]);

  const clearCartError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const syncCartData = useCallback(() => {
    dispatch(syncCart(userId));
  }, [dispatch, userId]);

  const getProductQuantity = useCallback(
    (productId: number): number => {
      const item = items.find(item => item.product.id === productId);
      return item?.quantity || 0;
    },
    [items]
  );

  const isProductInCart = useCallback(
    (productId: number): boolean => {
      return items.some(item => item.product.id === productId);
    },
    [items]
  );

  const cartSummary = {
    isEmpty: items.length === 0,
    hasItems: items.length > 0,
    totalItems: itemCount,
    totalPrice: total,
    itemsCount: items.length,
    requiresAuth: !isAuthenticated,
  };

  return {
    
    items,
    total,
    itemCount,
    loading,
    error,
    cartSummary,
    isAuthenticated,
    
    addToCart: addProductToCart,
    updateQuantity: updateProductQuantity,
    removeFromCart: removeProduct,
    clearCart: clearCartItems,
    clearError: clearCartError,
    syncCart: syncCartData,
    
    getProductQuantity,
    isProductInCart,
  };
};