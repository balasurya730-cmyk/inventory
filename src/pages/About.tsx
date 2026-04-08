import Navbar from '../components/Navbar';
import { Target, Users, Lightbulb, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6 text-center">About StockPro</h1>
          <p className="text-xl text-center text-blue-50 max-w-3xl mx-auto">
            Revolutionizing inventory management for small businesses and retailers
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white rounded-2xl shadow-xl p-12 mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            StockPro is designed to empower small businesses and retailers with enterprise-level
            inventory management tools. We believe that every business, regardless of size,
            deserves access to intelligent stock monitoring, dynamic pricing, and comprehensive
            profit analytics.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            Our platform combines artificial intelligence with intuitive design to help you make
            smarter business decisions, reduce waste, optimize pricing, and maximize profitability.
            We're committed to helping businesses grow by providing the tools they need to succeed
            in today's competitive market.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Target className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become the leading stock monitoring and pricing solution for small to medium
              businesses worldwide, helping them compete effectively in the digital age through
              data-driven insights and automation.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Lightbulb className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Innovation</h3>
            <p className="text-gray-600 leading-relaxed">
              We continuously innovate by integrating the latest AI and machine learning
              technologies to provide predictive analytics, automated alerts, and intelligent
              pricing recommendations that drive business growth.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <Users className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Customer First</h3>
            <p className="text-gray-600 leading-relaxed">
              Our customers are at the heart of everything we do. We listen to feedback,
              understand challenges, and build features that directly address the needs of
              retailers and small business owners.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Award className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Excellence</h3>
            <p className="text-gray-600 leading-relaxed">
              We maintain the highest standards in security, reliability, and user experience.
              Your data is encrypted, backups are automated, and our platform is designed for
              99.9% uptime to ensure your business never stops.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Why Businesses Choose StockPro
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">50M+</div>
              <p className="text-gray-600">Products Tracked</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">99.9%</div>
              <p className="text-gray-600">Uptime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
