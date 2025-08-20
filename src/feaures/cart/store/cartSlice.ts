import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { CartState, AddToCartPayload, UpdateQuantityPayload } from '../types';
import { cartService } from '../services/cartService';

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
  loading: false,
  error: null,
};

export const loadCart = createAsyncThunk(
  'cart/loadCart',
  async (userId: number | undefined, { rejectWithValue }) => {
    try {
      const cart = cartService.getCart(userId);
      return cart;
    } catch (error) {
      console.error('Error loading cart:', error);
      return rejectWithValue('Error al cargar el carrito');
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ product, quantity = 1, userId }: AddToCartPayload & { userId?: number }, { rejectWithValue }) => {
    try {
      if (quantity > product.stock) {
        return rejectWithValue(`Solo hay ${product.stock} unidades disponibles`);
      }

      const updatedCart = cartService.addItem(product, quantity, userId);
      return updatedCart;
    } catch (error) {
      console.error('Error adding to cart:', error);
      return rejectWithValue('Error al agregar producto al carrito');
    }
  }
);

export const updateQuantity = createAsyncThunk(
  'cart/updateQuantity',
  async ({ productId, quantity, userId }: UpdateQuantityPayload & { userId?: number }, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { cart: CartState };
      const item = state.cart.items.find(item => item.product.id === productId);
      
      if (!item) {
        return rejectWithValue('Producto no encontrado en el carrito');
      }

      if (quantity > item.product.stock) {
        return rejectWithValue(`Solo hay ${item.product.stock} unidades disponibles`);
      }

      const updatedCart = cartService.updateQuantity(productId, quantity, userId);
      return updatedCart;
    } catch (error) {
      console.error('Error updating quantity:', error);
      return rejectWithValue('Error al actualizar cantidad');
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async ({ productId, userId }: { productId: number; userId?: number }, { rejectWithValue }) => {
    try {
      const updatedCart = cartService.removeItem(productId, userId);
      return updatedCart;
    } catch (error) {
      console.error('Error removing from cart:', error);
      return rejectWithValue('Error al remover producto del carrito');
    }
  }
);

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (userId: number | undefined, { rejectWithValue }) => {
    try {
      const emptyCart = cartService.clearCart(userId);
      return emptyCart;
    } catch (error) {
      console.error('Error clearing cart:', error);
      return rejectWithValue('Error al limpiar el carrito');
    }
  }
);

export const transferGuestCart = createAsyncThunk(
  'cart/transferGuestCart',
  async (userId: number, { rejectWithValue }) => {
    try {
      const transferredCart = cartService.transferGuestCartToUser(userId);
      return transferredCart;
    } catch (error) {
      console.error('Error transferring guest cart:', error);
      return rejectWithValue('Error al transferir carrito de invitado');
    }
  }
);

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    syncCart: (state, action) => {
      const userId = action.payload;
      const cart = cartService.getCart(userId);
      state.items = cart.items;
      state.total = cart.total;
      state.itemCount = cart.itemCount;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.loading = false;
        state.error = null;
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.loading = false;
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateQuantity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.loading = false;
        state.error = null;
      })
      .addCase(updateQuantity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.error = null;
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.error = null;
      })
      .addCase(transferGuestCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.itemCount = action.payload.itemCount;
        state.error = null;
      });
  },
});

export const { clearError, syncCart } = cartSlice.actions;