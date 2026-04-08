import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';
import { Product, Sale, Notification } from '../types';
import DashboardHeader from '../components/dashboard/DashboardHeader';
import StatsCards from '../components/dashboard/StatsCards';
import ProductManagement from '../components/dashboard/ProductManagement';
import SalesChart from '../components/dashboard/SalesChart';
import NotificationsPanel from '../components/dashboard/NotificationsPanel';
import AddProductModal from '../components/dashboard/AddProductModal';
import AddSaleModal from '../components/dashboard/AddSaleModal';

export default function Dashboard() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddSale, setShowAddSale] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
      checkLowStock();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      const [productsRes, salesRes, notificationsRes] = await Promise.all([
        supabase.from('products').select('*').order('created_at', { ascending: false }),
        supabase.from('sales').select('*').order('sale_date', { ascending: false }),
        supabase.from('notifications').select('*').order('created_at', { ascending: false }).limit(10),
      ]);

      if (productsRes.data) setProducts(productsRes.data);
      if (salesRes.data) setSales(salesRes.data);
      if (notificationsRes.data) setNotifications(notificationsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkLowStock = async () => {
    const { data: lowStockProducts } = await supabase
      .from('products')
      .select('*')
      .filter('stock_quantity', 'lte', supabase.raw('min_stock_level'));

    if (lowStockProducts && lowStockProducts.length > 0) {
      for (const product of lowStockProducts) {
        const existingNotification = notifications.find(
          (n) => n.message.includes(product.name) && !n.is_read
        );

        if (!existingNotification) {
          await supabase.from('notifications').insert({
            user_id: user?.id,
            title: 'Low Stock Alert',
            message: `${product.name} is running low. Current stock: ${product.stock_quantity}`,
            type: 'low_stock',
          });
        }
      }
      fetchData();
    }
  };

  const calculateDailyProfit = () => {
    const today = new Date().toISOString().split('T')[0];
    return sales
      .filter((sale) => sale.sale_date.startsWith(today))
      .reduce((sum, sale) => sum + sale.profit, 0);
  };

  const calculateMonthlyProfit = () => {
    const thisMonth = new Date().toISOString().substring(0, 7);
    return sales
      .filter((sale) => sale.sale_date.startsWith(thisMonth))
      .reduce((sum, sale) => sum + sale.profit, 0);
  };

  const calculateTotalRevenue = () => {
    const thisMonth = new Date().toISOString().substring(0, 7);
    return sales
      .filter((sale) => sale.sale_date.startsWith(thisMonth))
      .reduce((sum, sale) => sum + sale.total_price, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        onAddProduct={() => setShowAddProduct(true)}
        onAddSale={() => setShowAddSale(true)}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsCards
          totalProducts={products.length}
          lowStockCount={products.filter((p) => p.stock_quantity <= p.min_stock_level).length}
          dailyProfit={calculateDailyProfit()}
          monthlyProfit={calculateMonthlyProfit()}
          totalRevenue={calculateTotalRevenue()}
        />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <SalesChart sales={sales} />
            <ProductManagement
              products={products}
              onUpdate={fetchData}
            />
          </div>

          <div>
            <NotificationsPanel
              notifications={notifications}
              onUpdate={fetchData}
            />
          </div>
        </div>
      </div>

      {showAddProduct && (
        <AddProductModal
          onClose={() => setShowAddProduct(false)}
          onSuccess={() => {
            fetchData();
            setShowAddProduct(false);
          }}
        />
      )}

      {showAddSale && (
        <AddSaleModal
          products={products}
          onClose={() => setShowAddSale(false)}
          onSuccess={() => {
            fetchData();
            checkLowStock();
            setShowAddSale(false);
          }}
        />
      )}
    </div>
  );
}
