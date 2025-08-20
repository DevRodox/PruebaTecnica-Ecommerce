import React, { useState } from 'react';
import { ArrowLeft, Star, ShoppingCart, Plus, Minus, Heart, Share2 } from 'lucide-react';
import { Link } from 'react-router';
import { Card } from '../../../../shared/components/Card/Card';
import { Button } from '../../../../shared/components/Button/Button';
import { Loading } from '../../../../shared/components/Loading/Loading';
import { useProducts } from '../../hooks/useProducts';
import { useCart } from '../../../cart/hooks/useCart';
import { formatCurrency, capitalize } from '../../../../shared/utils';

interface ProductDetailProps {
  productId: number;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ productId }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const { currentProduct, loading, error, loadProductById } = useProducts();
  const { addToCart, isProductInCart, getProductQuantity } = useCart();

  React.useEffect(() => {
    loadProductById(productId);
  }, [productId, loadProductById]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Cargando producto..." />
      </div>
    );
  }

  if (error || !currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Producto no encontrado
          </h2>
          <p className="text-gray-600 mb-6">
            {error || 'El producto que buscas no existe o ha sido eliminado.'}
          </p>
          <Link to="/products">
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a productos
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const product = currentProduct;
  const isOutOfStock = product.stock === 0;
  const maxQuantity = Math.min(product.stock, 10);
  const cartQuantity = getProductQuantity(product.id);
  const inCart = isProductInCart(product.id);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= maxQuantity) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    try {
      const success = await addToCart(product, quantity);
      if (success) {
        console.log(`${quantity} x ${product.name} agregado al carrito`);
      }
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary-600">Inicio</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-primary-600">Productos</Link>
            <span>/</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-primary-600">
              {capitalize(product.category)}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>
        </nav>

        <div className="mb-6">
          <Link to="/products">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver a productos
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <Card className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </Card>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-primary-600 font-medium">{product.brand}</span>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {product.rating.toFixed(1)} ({Math.floor(product.rating * 27)} reseñas)
                </span>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-primary-600">
                  {formatCurrency(product.price)}
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Descripción
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Disponibilidad:
                </span>
                <span className={`text-sm font-medium ${
                  isOutOfStock ? 'text-red-600' : 
                  product.stock <= 5 ? 'text-orange-600' : 'text-green-600'
                }`}>
                  {isOutOfStock ? 'Agotado' : 
                   product.stock <= 5 ? `Solo ${product.stock} disponibles` : 
                   'En stock'}
                </span>
              </div>
              {inCart && (
                <div className="mt-2 text-sm text-blue-600">
                  Ya tienes {cartQuantity} en tu carrito
                </div>
              )}
            </div>

            {!isOutOfStock && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cantidad
                  </label>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center border border-gray-300 rounded-md">
                      <button
                        onClick={() => handleQuantityChange(quantity - 1)}
                        disabled={quantity <= 1}
                        className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 text-gray-900 font-medium min-w-[3rem] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(quantity + 1)}
                        disabled={quantity >= maxQuantity}
                        className="p-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      Máximo {maxQuantity} por compra
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={isAddingToCart || isOutOfStock}
                  className="w-full"
                  size="lg"
                >
                  {isAddingToCart ? (
                    <Loading size="sm" text="" />
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Agregar al carrito
                    </>
                  )}
                </Button>
              </div>
            )}

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Características
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Categoría:</span>
                  <span className="text-gray-900">{capitalize(product.category)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Marca:</span>
                  <span className="text-gray-900">{product.brand}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">SKU:</span>
                  <span className="text-gray-900">#{product.id.toString().padStart(6, '0')}</span>
                </div>
              </div>

              {product.tags && product.tags.length > 0 && (
                <div className="mt-4">
                  <span className="text-sm text-gray-600 mb-2 block">Etiquetas:</span>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};