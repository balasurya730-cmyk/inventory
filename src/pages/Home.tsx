import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { BarChart3, Package, TrendingUp, Bell, Shield, Globe } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-br from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Intelligent Stock Monitoring & Pricing System
            </h1>
            <p className="text-xl mb-8 text-blue-50 max-w-3xl mx-auto">
              Empower your retail business with AI-driven stock management, dynamic pricing,
              and real-time profit analytics. Make smarter decisions with data-driven insights.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/signup"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg"
              >
                Get Started Free
              </Link>
              <Link
                to="/features"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition-colors text-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Why Choose StockPro?
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to manage your inventory and maximize profits
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Package className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Smart Inventory</h3>
            <p className="text-gray-600 leading-relaxed">
              Track stock levels in real-time with automated alerts for low inventory.
              Never run out of popular products again.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Dynamic Pricing</h3>
            <p className="text-gray-600 leading-relaxed">
              AI-powered pricing recommendations based on market trends, costs, and
              profit margins to optimize revenue.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Profit Analytics</h3>
            <p className="text-gray-600 leading-relaxed">
              Comprehensive profit tracking with daily, monthly, and per-product analysis.
              Make data-driven business decisions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Bell className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Smart Alerts</h3>
            <p className="text-gray-600 leading-relaxed">
              Receive instant notifications for low stock, price changes, and important
              business events. Stay informed always.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Secure & Reliable</h3>
            <p className="text-gray-600 leading-relaxed">
              Enterprise-grade security with encrypted data storage. Your business
              information is always protected.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Globe className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Multi-Language</h3>
            <p className="text-gray-600 leading-relaxed">
              Support for English, Tamil, and Hindi. Use the platform in your preferred
              language for better understanding.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 text-blue-50">
            Join thousands of retailers using StockPro to manage inventory and boost profits
          </p>
          <Link
            to="/signup"
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-lg"
          >
            Start Your Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}
