import { useState } from 'react';
import { Minus, Plus, Trash2, AlertCircle } from 'lucide-react';
import { Button } from '../../../../shared/components/Button/Button';
import { Loading } from '../../../../shared/components/Loading/Loading';
import type { CartItemProps } from '../../types';
import { formatCurrency, truncateText } from '../../../../shared/utils';

export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const { product, quantity } = item;
  const itemTotal = product.price * quantity;
  const isOutOfStock = product.stock === 0;
  const exceedsStock = quantity > product.stock;

  const handleQuantityChange = async (newQuantity: number) => {
    if (newQuantity < 1) return;
    
    setIsUpdating(true);
    try {
      await onUpdateQuantity(product.id, newQuantity);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      await onRemoveItem(product.id);
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg">
      <div className="relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-md"
        />
        {(isOutOfStock || exceedsStock) && (
          <div className="absolute inset-0 bg-red-500 bg-opacity-20 rounded-md flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 mb-1">
          {truncateText(product.name, 60)}
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          {truncateText(product.description, 80)}
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="capitalize">{product.category}</span>
          <span>{product.brand}</span>
        </div>
        
        {isOutOfStock && (
          <div className="mt-2 text-sm text-red-600 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1" />
            Producto agotado
          </div>
        )}
        {exceedsStock && !isOutOfStock && (
          <div className="mt-2 text-sm text-orange-600 flex items-center">
            <AlertCircle className="w-4 h-4 mr-1" />
            Solo quedan {product.stock} unidades disponibles
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center border border-gray-300 rounded-md">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1 || isUpdating || isRemoving}
            className="border-0 rounded-none px-3 py-1"
            ariaLabel="Disminuir cantidad"
          >
            <Minus className="w-4 h-4" />
          </Button>
          
          <div className="px-3 py-1 min-w-[3rem] text-center border-x border-gray-300">
            {isUpdating ? (
              <Loading size="sm" text="" />
            ) : (
              <span className="font-medium">{quantity}</span>
            )}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= product.stock || isUpdating || isRemoving}
            className="border-0 rounded-none px-3 py-1"
            ariaLabel="Aumentar cantidad"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        <Button
          variant="danger"
          size="sm"
          onClick={handleRemove}
          disabled={isUpdating || isRemoving}
          ariaLabel={`Remover ${product.name} del carrito`}
        >
          {isRemoving ? (
            <Loading size="sm" text="" />
          ) : (
            <Trash2 className="w-4 h-4" />
          )}
        </Button>
      </div>

      <div className="flex flex-col items-end text-right min-w-[5rem]">
        <div className="text-lg font-semibold text-gray-900">
          {formatCurrency(itemTotal)}
        </div>
        <div className="text-sm text-gray-500">
          {formatCurrency(product.price)} c/u
        </div>
      </div>
    </div>
  );
};