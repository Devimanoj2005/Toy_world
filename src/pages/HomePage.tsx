import { useEffect, useState } from 'react';
import { Sparkles, TrendingUp, Heart, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Product, StoreSettings } from '../types/database';
import ProductCard from '../components/ProductCard';
import type { OrderDetails } from '../types/order';
import OrderForm from '../components/OrderForm';
import OrderReview from '../components/OrderReview';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsResult, settingsResult] = await Promise.all([
        supabase
          .from('products')
          .select('*')
          .eq('featured', true)
          .eq('in_stock', true)
          .limit(6),
        supabase.from('store_settings').select('*').limit(1).maybeSingle(),
      ]);

      if (productsResult.data) {
        setFeaturedProducts(productsResult.data);
      }

      if (settingsResult.data) {
        setStoreSettings(settingsResult.data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm px-6 py-2 rounded-full">
              <Sparkles size={20} />
              <span className="font-semibold">Welcome to ToyKart</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Magical Toys for
              <br />
              <span className="bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                Happy Children
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white opacity-90 max-w-2xl mx-auto">
              Discover amazing toys that spark imagination and bring joy to every child's day
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <button
                onClick={() => onNavigate('products')}
                className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-50 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105"
              >
                Browse All Toys
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-orange-600 transition-all duration-300"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Premium Quality</h3>
            <p className="text-gray-600">Safe, durable toys tested for quality</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-green-400 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Quick delivery right to your doorstep</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center">
            <div className="bg-gradient-to-br from-pink-400 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Happy Customers</h3>
            <p className="text-gray-600">Thousands of satisfied families</p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Featured Toys
          </h2>
          <p className="text-xl text-gray-600">
            Our most popular toys loved by kids everywhere
          </p>
        </div>

        {featuredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onBuyClick={setSelectedProduct}
                />
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={() => onNavigate('products')}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                View All Products
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No featured products available at the moment.</p>
          </div>
        )}
      </section>

      {selectedProduct && !orderDetails && (
        <OrderForm
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onContinue={(order) => {
            setOrderDetails(order);
            setSelectedProduct(null);
          }}
        />
      )}

      {orderDetails && storeSettings && (
        <OrderReview
          order={orderDetails}
          whatsappNumber={storeSettings.whatsapp_number}
          onClose={() => setOrderDetails(null)}
          onEdit={() => {
            setSelectedProduct(orderDetails.product);
            setOrderDetails(null);
          }}
        />
      )}
    </div>
  );
}
