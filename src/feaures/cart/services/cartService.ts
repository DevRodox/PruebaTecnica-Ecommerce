import type { Cart, CartItem, Product } from '../../../shared/types';
import { storage } from '../../../shared/utils';

const getCartStorageKey = (userId?: number): string => {
  return userId ? `ecommerce_cart_user_${userId}` : 'ecommerce_cart_guest';
};

export const cartService = {
  getCart: (userId?: number): Cart => {
    try {
      const cartKey = getCartStorageKey(userId);
      const savedCart = storage.get<Cart>(cartKey);
      
      if (savedCart && savedCart.items) {
        return {
          items: savedCart.items,
          total: savedCart.total || 0,
          itemCount: savedCart.itemCount || 0,
        };
      }
      
      return {
        items: [],
        total: 0,
        itemCount: 0,
      };
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      return {
        items: [],
        total: 0,
        itemCount: 0,
      };
    }
  },

  saveCart: (cart: Cart, userId?: number): void => {
    try {
      const cartKey = getCartStorageKey(userId);
      storage.set(cartKey, cart);
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  },

  addItem: (product: Product, quantity = 1, userId?: number): Cart => {
    const currentCart = cartService.getCart(userId);
    const existingItemIndex = currentCart.items.findIndex(
      item => item.product.id === product.id
    );

    let updatedItems: CartItem[];

    if (existingItemIndex >= 0) {
      updatedItems = currentCart.items.map((item, index) =>
        index === existingItemIndex
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      updatedItems = [...currentCart.items, { product, quantity }];
    }

    const updatedCart = cartService.calculateTotals({ ...currentCart, items: updatedItems });
    cartService.saveCart(updatedCart, userId);
    return updatedCart;
  },

  updateQuantity: (productId: number, quantity: number, userId?: number): Cart => {
    const currentCart = cartService.getCart(userId);
    
    if (quantity <= 0) {
      return cartService.removeItem(productId, userId);
    }

    const updatedItems = currentCart.items.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    );

    const updatedCart = cartService.calculateTotals({ ...currentCart, items: updatedItems });
    cartService.saveCart(updatedCart, userId);
    return updatedCart;
  },

  removeItem: (productId: number, userId?: number): Cart => {
    const currentCart = cartService.getCart(userId);
    const updatedItems = currentCart.items.filter(
      item => item.product.id !== productId
    );

    const updatedCart = cartService.calculateTotals({ ...currentCart, items: updatedItems });
    cartService.saveCart(updatedCart, userId);
    return updatedCart;
  },

  clearCart: (userId?: number): Cart => {
    const emptyCart: Cart = {
      items: [],
      total: 0,
      itemCount: 0,
    };
    cartService.saveCart(emptyCart, userId);
    return emptyCart;
  },

  transferGuestCartToUser: (userId: number): Cart => {
    try {
      const guestCart = cartService.getCart(); // Sin userId = carrito de invitado
      const userCart = cartService.getCart(userId);

      if (guestCart.items.length > 0) {
        const combinedItems = [...userCart.items];
        
        guestCart.items.forEach(guestItem => {
          const existingIndex = combinedItems.findIndex(
            item => item.product.id === guestItem.product.id
          );
          
          if (existingIndex >= 0) {
            combinedItems[existingIndex].quantity += guestItem.quantity;
          } else {
            combinedItems.push(guestItem);
          }
        });

        const finalCart = cartService.calculateTotals({ ...userCart, items: combinedItems });
        cartService.saveCart(finalCart, userId);
        
        cartService.clearCart();
        
        return finalCart;
      }

      return userCart;
    } catch (error) {
      console.error('Error transferring guest cart:', error);
      return cartService.getCart(userId);
    }
  },

  calculateTotals: (cart: Cart): Cart => {
    const total = cart.items.reduce(
      (sum, item) => sum + (item.product.price * item.quantity),
      0
    );
    
    const itemCount = cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    return {
      ...cart,
      total: Math.round(total * 100) / 100,
      itemCount,
    };
  },

  validateStock: (cart: Cart): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    cart.items.forEach(item => {
      if (item.quantity > item.product.stock) {
        errors.push(
          `${item.product.name}: solo quedan ${item.product.stock} unidades disponibles`
        );
      }
    });

    return {
      isValid: errors.length === 0,
      errors,
    };
  },

  getProductQuantity: (productId: number, userId?: number): number => {
    const cart = cartService.getCart(userId);
    const item = cart.items.find(item => item.product.id === productId);
    return item?.quantity || 0;
  },
};