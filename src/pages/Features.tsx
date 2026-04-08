import Navbar from '../components/Navbar';
import {
  Package,
  TrendingUp,
  DollarSign,
  Bell,
  BarChart3,
  Calendar,
  Shield,
  Smartphone,
  Globe,
  Zap,
  Database,
  Settings,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Real-Time Stock Monitoring',
      description:
        'Track inventory levels in real-time across all your products. Get instant updates on stock movements and availability.',
      color: 'blue',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Dynamic Pricing System',
      description:
        'AI-powered pricing recommendations that adapt to market conditions, competition, and your profit margins.',
      color: 'green',
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Profit Calculation',
      description:
        'Automatic profit tracking per product, daily totals, and monthly summaries. Know exactly how much you earn.',
      color: 'blue',
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: 'Low Stock Alerts',
      description:
        'Never run out of stock again. Get instant notifications when products fall below minimum levels.',
      color: 'green',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Advanced Analytics',
      description:
        'Comprehensive charts and graphs showing sales trends, stock levels, and profit margins over time.',
      color: 'blue',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Sales Tracking',
      description:
        'Record and analyze all sales transactions with detailed insights into quantities, revenues, and profits.',
      color: 'green',
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Product Management',
      description:
        'Easy-to-use interface for adding, editing, and organizing products with categories, SKUs, and images.',
      color: 'blue',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'AI Predictions',
      description:
        'Machine learning algorithms predict stock requirements and optimal reorder points based on historical data.',
      color: 'green',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure & Private',
      description:
        'Bank-level encryption for all your data. Role-based access control and audit logs for complete security.',
      color: 'blue',
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'Responsive Design',
      description:
        'Access your dashboard from any device - desktop, tablet, or mobile. Fully optimized for all screen sizes.',
      color: 'green',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Multi-Language Support',
      description:
        'Use StockPro in English, Tamil, or Hindi. Switch languages anytime to suit your preference.',
      color: 'blue',
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: 'Customizable Settings',
      description:
        'Configure minimum stock levels, pricing rules, notification preferences, and more to match your business needs.',
      color: 'green',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6 text-center">Powerful Features</h1>
          <p className="text-xl text-center text-blue-50 max-w-3xl mx-auto">
            Everything you need to run a successful retail business in one platform
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                  feature.color === 'blue' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                }`}
              >
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Experience All Features?</h2>
          <p className="text-xl mb-8 text-blue-50">
            Start your free trial today and see how StockPro can transform your business
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg">
            Get Started Now
          </button>
        </div>
      </div>
    </div>
  );
}
