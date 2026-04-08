import { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';
import { Product } from '../../types';
import { CreditCard as Edit2, Trash2, Package } from 'lucide-react';

interface ProductManagementProps {
  products: Product[];
  onUpdate: () => void;
}

export default function ProductManagement({ products, onUpdate }: ProductManagementProps) {
  const { t } = useLanguage();
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await supabase.from('products').delete().eq('id', id);
      onUpdate();
    }
  };

  const handleUpdate = async (product: Product) => {
    await supabase
      .from('products')
      .update({
        name: product.name,
        selling_price: product.selling_price,
        stock_quantity: product.stock_quantity,
        min_stock_level: product.min_stock_level,
      })
      .eq('id', product.id);
    setEditingProduct(null);
    onUpdate();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{t('products')}</h2>
        <Package className="w-6 h-6 text-blue-600" />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('category')}</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('price')}</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('stock')}</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">
                  No products yet. Add your first product to get started!
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  {editingProduct?.id === product.id ? (
                    <>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={editingProduct.name}
                          onChange={(e) =>
                            setEditingProduct({ ...editingProduct, name: e.target.value })
                          }
                          className="w-full px-2 py-1 border border-gray-300 rounded"
                        />
                      </td>
                      <td className="py-3 px-4">{product.category}</td>
                      <td className="py-3 px-4">
                        <input
                          type="number"
                          value={editingProduct.selling_price}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              selling_price: parseFloat(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 rounded"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="number"
                          value={editingProduct.stock_quantity}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              stock_quantity: parseInt(e.target.value),
                            })
                          }
                          className="w-20 px-2 py-1 border border-gray-300 rounded"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleUpdate(editingProduct)}
                          className="text-green-600 hover:text-green-700 mr-2"
                        >
                          {t('save')}
                        </button>
                        <button
                          onClick={() => setEditingProduct(null)}
                          className="text-gray-600 hover:text-gray-700"
                        >
                          {t('cancel')}
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3 px-4 font-medium text-gray-800">{product.name}</td>
                      <td className="py-3 px-4 text-gray-600">{product.category}</td>
                      <td className="py-3 px-4 text-gray-800">₹{product.selling_price}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            product.stock_quantity <= product.min_stock_level
                              ? 'bg-red-100 text-red-700'
                              : 'bg-green-100 text-green-700'
                          }`}
                        >
                          {product.stock_quantity}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => setEditingProduct(product)}
                          className="text-blue-600 hover:text-blue-700 mr-3"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
