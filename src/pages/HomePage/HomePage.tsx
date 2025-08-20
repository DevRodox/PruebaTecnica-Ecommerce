import { Link } from 'react-router';
import { ShoppingBag, Star, Truck, Shield, Headphones } from 'lucide-react';
import { Button } from '../../shared/components/Button/Button';
import { Card } from '../../shared/components/Card/Card';

export const HomePage: React.FC = () => {
  const features = [
    {
      icon: <Truck className="w-8 h-8 text-primary-600" />,
      title: 'Envío Gratis',
      description: 'En compras mayores a $100 pesos'
    },
    {
      icon: <Shield className="w-8 h-8 text-primary-600" />,
      title: 'Compra Segura',
      description: 'Tus datos están protegidos'
    },
    {
      icon: <Headphones className="w-8 h-8 text-primary-600" />,
      title: 'Soporte 24/7',
      description: 'Estamos aquí para ayudarte'
    },
    {
      icon: <Star className="w-8 h-8 text-primary-600" />,
      title: 'Calidad Premium',
      description: 'Solo los mejores productos'
    }
  ];

  const categories = [
    {
      id: 'electronics',
      name: 'Electrónicos',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
      description: 'Dispositivos y gadgets de última tecnología'
    },
    {
      id: 'footwear',
      name: 'Calzado',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
      description: 'Zapatos y zapatillas para toda ocasión'
    },
    {
      id: 'clothing',
      name: 'Ropa',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400',
      description: 'Prendas de vestir y accesorios'
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black">
              Bienvenido a EcommerceApp
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-primary-100 text-black">
              Descubre productos increíbles con la mejor calidad y precios competitivos.
              Tu tienda online de confianza.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Explorar Productos
                </Button>
              </Link>
              <Link to="/categories">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white hover:text-primary-600">
                  Ver Categorías
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Por qué elegir EcommerceApp?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Ofrecemos la mejor experiencia de compra online con beneficios únicos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explora nuestras categorías
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Encuentra exactamente lo que buscas en nuestras categorías especializadas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link key={category.id} to={`/products?category=${category.id}`}>
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg aspect-square mb-4">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-2xl font-bold text-white text-center">
                        {category.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 text-center group-hover:text-primary-600 transition-colors">
                    {category.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">
            ¿Listo para empezar a comprar?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Únete a miles de clientes satisfechos que ya confían en nosotros
          </p>
          <Link to="/products">
            <Button size="lg" variant="secondary">
              Ver todos los productos
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};