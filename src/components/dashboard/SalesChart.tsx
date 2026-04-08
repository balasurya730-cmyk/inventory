import { useLanguage } from '../../contexts/LanguageContext';
import { Sale } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface SalesChartProps {
  sales: Sale[];
}

export default function SalesChart({ sales }: SalesChartProps) {
  const { t } = useLanguage();

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const last7Days = getLast7Days();

  const chartData = last7Days.map((date) => {
    const daySales = sales.filter((sale) => sale.sale_date.startsWith(date));
    const revenue = daySales.reduce((sum, sale) => sum + sale.total_price, 0);
    const profit = daySales.reduce((sum, sale) => sum + sale.profit, 0);

    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: revenue,
      profit: profit,
    };
  });

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Sales & Profit (Last 7 Days)</h2>
        <TrendingUp className="w-6 h-6 text-green-600" />
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="revenue" fill="#3B82F6" name="Revenue (₹)" />
          <Bar dataKey="profit" fill="#10B981" name="Profit (₹)" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Profit Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="profit" stroke="#10B981" strokeWidth={2} name="Profit (₹)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
