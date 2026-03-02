import { X, Edit, MessageCircle } from 'lucide-react';
import type { OrderDetails } from '../types/order';

interface OrderReviewProps {
  order: OrderDetails;
  whatsappNumber: string;
  onClose: () => void;
  onEdit: () => void;
}

export default function OrderReview({ order, whatsappNumber, onClose, onEdit }: OrderReviewProps) {
  const totalPrice = order.product.price * order.quantity;

  const generateWhatsAppMessage = () => {
    const message = `Hello! I want to order this toy:

*Product:* ${order.product.name}
*Price:* ₹${order.product.price.toFixed(2)}
*Quantity:* ${order.quantity}
*Total:* ₹${totalPrice.toFixed(2)}

*Customer Details:*
Name: ${order.customerName}
Phone: ${order.phoneNumber}
Address: ${order.address}${order.note ? `\nNote: ${order.note}` : ''}

Please confirm my order. Thank you!`;

    return encodeURIComponent(message);
  };

  const handleWhatsAppClick = () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-cyan-600 text-white p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-2xl font-bold">Review Your Order</h2>
          <button
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-5 rounded-xl">
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Order Summary</h3>

            <div className="flex gap-4 mb-4">
              <img
                src={order.product.image_url}
                alt={order.product.name}
                className="w-24 h-24 object-cover rounded-lg shadow-md"
              />
              <div className="flex-1">
                <h4 className="font-bold text-gray-800">{order.product.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{order.product.description}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Price per item:</span>
                <span className="font-semibold">₹{order.product.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quantity:</span>
                <span className="font-semibold">{order.quantity}</span>
              </div>
              <div className="border-t-2 border-orange-200 pt-2 mt-2 flex justify-between">
                <span className="font-bold text-gray-800">Total:</span>
                <span className="font-bold text-green-600 text-xl">₹{totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-5 rounded-xl">
            <h3 className="font-bold text-gray-800 mb-4 text-lg">Customer Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-600 block mb-1">Name:</span>
                <span className="font-semibold text-gray-800">{order.customerName}</span>
              </div>
              <div>
                <span className="text-gray-600 block mb-1">Phone:</span>
                <span className="font-semibold text-gray-800">{order.phoneNumber}</span>
              </div>
              <div>
                <span className="text-gray-600 block mb-1">Address:</span>
                <span className="font-semibold text-gray-800">{order.address}</span>
              </div>
              {order.note && (
                <div>
                  <span className="text-gray-600 block mb-1">Note:</span>
                  <span className="font-semibold text-gray-800">{order.note}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onEdit}
              className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-xl font-bold hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
            >
              <Edit size={20} />
              Edit
            </button>
            <button
              onClick={handleWhatsAppClick}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} />
              Send via WhatsApp
            </button>
          </div>

          <p className="text-center text-xs text-gray-500">
            By clicking "Send via WhatsApp", you'll be redirected to WhatsApp with your order details pre-filled.
          </p>
        </div>
      </div>
    </div>
  );
}
