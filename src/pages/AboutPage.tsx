import { useEffect, useState } from 'react';
import { Heart, Award, Users, Truck } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { StoreSettings } from '../types/database';

export default function AboutPage() {
  const [storeSettings, setStoreSettings] = useState<StoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data } = await supabase
        .from('store_settings')
        .select('*')
        .limit(1)
        .maybeSingle();

      if (data) {
        setStoreSettings(data);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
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
      <div className="bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-xl opacity-90">Learn more about our story and values</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            {storeSettings?.store_name || 'ToyKart'}
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-lg leading-relaxed mb-4">
              {storeSettings?.store_description ||
                'Welcome to ToyKart, your trusted destination for quality toys that bring joy and spark imagination in children. We believe that play is essential for child development, and every toy should be safe, educational, and fun.'}
            </p>
            <p className="text-lg leading-relaxed">
              Our mission is to provide families with access to the best toys from around the world,
              carefully selected for their quality, safety, and ability to inspire creativity. We
              understand that choosing the right toy for your child is important, which is why we
              make ordering simple and convenient through WhatsApp.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-red-400 to-red-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Heart className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Our Passion</h3>
            <p className="text-gray-600">
              We're passionate about creating happy childhood memories. Every toy we offer is
              selected with love and care to ensure it brings maximum joy to your little ones.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Award className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Quality First</h3>
            <p className="text-gray-600">
              Safety and quality are our top priorities. All our toys meet international safety
              standards and are rigorously tested to ensure they're safe for children of all ages.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Users className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Customer Care</h3>
            <p className="text-gray-600">
              Your satisfaction is our success. We're always here to help you find the perfect toy
              and answer any questions you might have about our products.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-green-400 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <Truck className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Fast Delivery</h3>
            <p className="text-gray-600">
              We understand that excited kids can't wait! That's why we ensure quick processing and
              delivery of all orders, bringing smiles to your doorstep as fast as possible.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            We make toy shopping easy, safe, and fun. Order directly through WhatsApp with just a
            few taps - no complicated checkout processes, no hassle. Just pure joy delivered to
            your home!
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-lg font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🛡️</span>
              <span>Safe & Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span>Quick Ordering</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">💰</span>
              <span>Best Prices</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">😊</span>
              <span>Happy Customers</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
