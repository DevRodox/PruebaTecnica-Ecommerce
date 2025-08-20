import { ShoppingCart, ArrowLeft, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { CartItem } from '../CartItem/CartItem';
import { CartSummary } from '../CartSummary/CartSummary';
import { Button } from '../../../../shared/components/Button/Button';
import { Loading } from '../../../../shared/components/Loading/Loading';
import { useCart } from '../../hooks/useCart';

export const CartContainer: React.FC = () => {
  const {
    items,
    total,
    itemCount,
    loading,
    error,
    cartSummary,
    updateQuantity,
    removeFromCart,
    clearCart,
    clearError,
  } = useCart();

  const handleUpdateQuantity = async (productId: number, quantity: number) => {
    const success = await updateQuantity(productId, quantity);
    if (!success && error) {
      setTimeout(() => clearError(), 5000);
    }
  };

  const handleRemoveItem = async (productId: number) => {
    await removeFromCart(productId);
  };

  const handleClearCart = async () => {
    if (window.confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      await clearCart();
    }
  };

  const handleCheckout = () => {
    alert('Funcionalidad de checkout en desarrollo...');
  };

  if (loading && items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Cargando carrito..." />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            Carrito de Compras
          </h1>
          {!cartSummary.isEmpty && (
            <p className="text-gray-600 mt-2">
              {itemCount} artículo{itemCount !== 1 ? 's' : ''} en tu carrito
            </p>
          )}
        </div>

        <Link to="/products">
          <Button variant="outline" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Seguir comprando
          </Button>
        </Link>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
          <p className="text-sm">{error}</p>
          <button
            onClick={clearError}
            className="text-red-600 hover:text-red-800 text-sm underline mt-1"
          >
            Cerrar
          </button>
        </div>
      )}

      {cartSummary.isEmpty ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Tu carrito está vacío
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Parece que aún no has agregado ningún producto a tu carrito.
            ¡Explora nuestro catálogo y encuentra lo que necesitas!
          </p>
          <Link to="/products">
            <Button size="lg">
              Explorar productos
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Artículos ({itemCount})
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearCart}
                className="text-red-600 border-red-300 hover:bg-red-50"
                ariaLabel="Vaciar carrito"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Vaciar carrito
              </Button>
            </div>

            <div className="space-y-4">
              {items.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <CartSummary
              cart={{ items, total, itemCount }}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      )}
    </div>
  );
};