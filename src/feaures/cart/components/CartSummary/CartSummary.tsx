import { ShoppingBag, CreditCard } from 'lucide-react';
import { Card } from '../../../../shared/components/Card/Card';
import { Button } from '../../../../shared/components/Button/Button';
import type { CartSummaryProps } from '../../types';
import { formatCurrency } from '../../../../shared/utils';

export const CartSummary: React.FC<CartSummaryProps> = ({
  cart,
  onCheckout,
}) => {
  const { items, total, itemCount } = cart;
  
  const subtotal = total;
  const shipping = total > 100 ? 0 : 15; 
  const tax = Math.round(total * 0.16 * 100) / 100;
  const finalTotal = subtotal + shipping + tax;

  const isEmpty = items.length === 0;

  return (
    <Card className="sticky top-4">
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-4 border-b border-gray-200">
          <ShoppingBag className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">
            Resumen del pedido
          </h2>
        </div>

        {isEmpty ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  Productos ({itemCount} artículo{itemCount !== 1 ? 's' : ''})
                </span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Envío</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Gratis</span>
                  ) : (
                    formatCurrency(shipping)
                  )}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">IVA (16%)</span>
                <span className="font-medium">{formatCurrency(tax)}</span>
              </div>

              {shipping === 0 && total <= 100 && (
                <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
                  ¡Envío gratis! Tu pedido califica para envío sin costo.
                </div>
              )}

              {shipping > 0 && (
                <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                  Agrega {formatCurrency(100 - total)} más para envío gratis
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-900">Total</span>
                <span className="text-xl font-bold text-primary-600">
                  {formatCurrency(finalTotal)}
                </span>
              </div>

              <Button
                onClick={onCheckout}
                className="w-full"
                size="lg"
                ariaLabel="Proceder al checkout"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Proceder al pago
              </Button>
            </div>

            <div className="text-xs text-gray-500 space-y-1">
              <p>• Envío gratis en compras mayores a $100</p>
              <p>• Garantía de satisfacción de 30 días</p>
              <p>• Soporte al cliente 24/7</p>
            </div>
          </>
        )}
      </div>
    </Card>
  );
};