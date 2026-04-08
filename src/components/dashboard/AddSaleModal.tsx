import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Product } from '../../types';
import { X } from 'lucide-react';

interface AddSaleModalProps {
  products: Product[];
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddSaleModal({ products, onClose, onSuccess }: AddSaleModalProps) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [loading, setLoading] = useState(false);

  const selectedProduct = products.find((p) => p.id === selectedProductId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProduct) return;

    setLoading(true);

    try {
      const qty = parseInt(quantity);
      const totalPrice = selectedProduct.selling_price * qty;
      const totalCost = selectedProduct.cost_price * qty;
      const profit = totalPrice - totalCost;

      const { error: saleError } = await supabase.from('sales').insert({
        user_id: user?.id,
        product_id: selectedProduct.id,
        quantity: qty,
        unit_price: selectedProduct.selling_price,
        total_price: totalPrice,
        cost_price: selectedProduct.cost_price,
        profit: profit,
        sale_date: new Date().toISOString(),
      });

      if (saleError) throw saleError;

      const newStock = selectedProduct.stock_quantity - qty;
      const { error: updateError } = await supabase
        .from('products')
        .update({ stock_quantity: newStock })
        .eq('id', selectedProduct.id);

      if (updateError) throw updateError;

      onSuccess();
    } catch (error) {
      console.error('Error recording sale:', error);
      alert('Failed to record sale');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full">
        <div className="bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-800">{t('recordSale')}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Product *
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => setSelectedProductId(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Choose a product...</option>
              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} (Stock: {product.stock_quantity})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('quantity')} *
            </label>
            <input
              type="number"
              min="1"
              max={selectedProduct?.stock_quantity || 1}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            {selectedProduct && (
              <p className="text-sm text-gray-600 mt-1">
                Available: {selectedProduct.stock_quantity} units
              </p>
            )}
          </div>

          {selectedProduct && quantity && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Unit Price:</span>
                <span className="font-medium text-gray-800">
                  ₹{selectedProduct.selling_price}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Price:</span>
                <span className="font-medium text-gray-800">
                  ₹{(selectedProduct.selling_price * parseInt(quantity)).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Cost:</span>
                <span className="font-medium text-gray-800">
                  ₹{(selectedProduct.cost_price * parseInt(quantity)).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-base font-semibold pt-2 border-t border-green-300">
                <span className="text-green-700">{t('profit')}:</span>
                <span className="text-green-700">
                  ₹
                  {(
                    (selectedProduct.selling_price - selectedProduct.cost_price) *
                    parseInt(quantity)
                  ).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={loading || !selectedProductId}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Recording...' : t('recordSale')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
