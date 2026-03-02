import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { StoreSettings } from '../types/database';

export default function ContactPage() {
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

  const handleWhatsAppClick = () => {
    if (storeSettings) {
      const message = encodeURIComponent('Hello! I have a question about your products.');
      window.open(`https://wa.me/${storeSettings.whatsapp_number}?text=${message}`, '_blank');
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
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl opacity-90">We'd love to hear from you!</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-green-400 to-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <MessageCircle className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">WhatsApp</h3>
            <p className="text-gray-600 mb-6">
              The fastest way to reach us! Chat with us directly on WhatsApp for instant support.
            </p>
            {storeSettings && (
              <>
                <p className="text-gray-800 font-semibold mb-4">
                  {storeSettings.whatsapp_number}
                </p>
                <button
                  onClick={handleWhatsAppClick}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </button>
              </>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Phone className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Phone</h3>
            <p className="text-gray-600 mb-6">
              Prefer to talk? Give us a call and we'll be happy to assist you.
            </p>
            {storeSettings && (
              <a
                href={`tel:${storeSettings.whatsapp_number}`}
                className="text-gray-800 font-semibold text-lg hover:text-blue-600 transition-colors"
              >
                {storeSettings.whatsapp_number}
              </a>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-red-400 to-red-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Mail className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Email</h3>
            <p className="text-gray-600 mb-6">
              Send us an email and we'll get back to you within 24 hours.
            </p>
            {storeSettings?.contact_email && (
              <a
                href={`mailto:${storeSettings.contact_email}`}
                className="text-gray-800 font-semibold hover:text-red-600 transition-colors break-words"
              >
                {storeSettings.contact_email}
              </a>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <MapPin className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Address</h3>
            <p className="text-gray-600 mb-6">Visit our store or send us mail at:</p>
            {storeSettings?.contact_address && (
              <p className="text-gray-800 font-semibold">{storeSettings.contact_address}</p>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="flex items-start gap-6 mb-6">
            <div className="bg-white bg-opacity-20 p-4 rounded-full flex-shrink-0">
              <Clock size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Business Hours</h2>
              <div className="space-y-2 text-lg">
                <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
                <p>Sunday: 10:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
          <p className="text-lg opacity-90">
            We're here to help you find the perfect toy! Feel free to reach out anytime during our
            business hours.
          </p>
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Order via WhatsApp</h2>
          <p className="text-gray-600 mb-6">
            Want to place an order? Simply browse our products and click "Buy via WhatsApp" on any
            toy. Your order details will be automatically sent to us!
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2"
          >
            <MessageCircle size={24} />
            Start Chatting
          </button>
        </div>
      </div>
    </div>
  );
}
