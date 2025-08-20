import { useEffect } from 'react';
import { Link } from 'react-router';
import { Package, ArrowRight } from 'lucide-react';
import { Card } from '../../shared/components/Card/Card';
import { Loading } from '../../shared/components/Loading/Loading';
import { useProducts } from '../../feaures/products/hooks/useProducts';

export const CategoriesPage: React.FC = () => {
  const { categories, loading, loadCategories } = useProducts();

  useEffect(() => {
    if (categories.length === 0) {
      loadCategories();
    }
  }, [categories.length, loadCategories]);

  const categoryImages = {
    electronics: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    footwear: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    clothing: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Cargando categorías..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Nuestras Categorías
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Explora nuestra amplia gama de productos organizados por categorías.
            Encuentra exactamente lo que buscas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${category.id}`}
              className="group"
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden rounded-lg aspect-video mb-6">
                  <img
                    src={categoryImages[category.id as keyof typeof categoryImages] || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <Package className="w-8 h-8 text-white mb-2" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      {category.description}
                    </p>
                  </div>

                  <div className="flex items-center text-primary-600 group-hover:text-primary-700 transition-colors">
                    <span className="text-sm font-medium">Ver productos</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {categories.length === 0 && !loading && (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No hay categorías disponibles
            </h3>
            <p className="text-gray-600">
              Las categorías se cargarán pronto. Vuelve a intentarlo más tarde.
            </p>
          </div>
        )}

        <div className="mt-16 text-center">
          <div className="bg-primary-600 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-primary-100 mb-6">
              Explora todos nuestros productos o usa nuestro buscador avanzado
            </p>
            <Link to="/products">
              <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
                Ver todos los productos
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};