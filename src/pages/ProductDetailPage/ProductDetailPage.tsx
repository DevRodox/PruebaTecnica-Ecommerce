import { useParams } from 'react-router';
import { ProductDetail } from '../../feaures/products/components/ProductDetail/ProductDetail';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  
  if (!id || isNaN(Number(id))) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            ID de producto inválido
          </h2>
          <p className="text-gray-600">
            El ID del producto proporcionado no es válido.
          </p>
        </div>
      </div>
    );
  }

  return <ProductDetail productId={Number(id)} />;
};