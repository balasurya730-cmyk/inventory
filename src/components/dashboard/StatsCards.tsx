import { useLanguage } from '../../contexts/LanguageContext';
import { Package, AlertTriangle, TrendingUp, DollarSign, Calendar } from 'lucide-react';

interface StatsCardsProps {
  totalProducts: number;
  lowStockCount: number;
  dailyProfit: number;
  monthlyProfit: number;
  totalRevenue: number;
}

export default function StatsCards({
  totalProducts,
  lowStockCount,
  dailyProfit,
  monthlyProfit,
  totalRevenue,
}: StatsCardsProps) {
  const { t } = useLanguage();

  const stats = [
    {
      icon: <Package className="w-8 h-8" />,
      label: t('totalProducts'),
      value: totalProducts,
      color: 'blue',
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      label: t('lowStock'),
      value: lowStockCount,
      color: 'red',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      label: t('dailyProfit'),
      value: `₹${dailyProfit.toFixed(2)}`,
      color: 'green',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      label: t('monthlyProfit'),
      value: `₹${monthlyProfit.toFixed(2)}`,
      color: 'blue',
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      label: 'Monthly Revenue',
      value: `₹${totalRevenue.toFixed(2)}`,
      color: 'green',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 ${
              stat.color === 'blue'
                ? 'bg-blue-100 text-blue-600'
                : stat.color === 'green'
                ? 'bg-green-100 text-green-600'
                : 'bg-red-100 text-red-600'
            }`}
          >
            {stat.icon}
          </div>
          <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
