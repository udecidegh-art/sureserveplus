import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, Heart, CheckCircle, Users, Building2, Shield, Coffee } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-orange-500 via-red-600 to-red-800 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-24">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Reliable Service,<br />Delivered with Confidence
              </h1>
              <p className="text-lg md:text-xl text-orange-100 mb-8">
                Your trusted partner for comprehensive workforce solutions, facility management,
                and professional staffing services across all industries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup?role=applicant"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition shadow-lg"
                >
                  Find Work
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  to="/signup?role=employer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-red-900 rounded-lg font-semibold hover:bg-yellow-300 transition border-2 border-white shadow-lg"
                >
                  Hire Staff
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <img
                src="/Front_Page_image.png"
                alt="Sure Serve Team - Professional Workforce Solutions"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading provider of workforce solutions, setting the standard for
                excellence, reliability, and innovation in service delivery across all sectors.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To deliver exceptional workforce and facility management services that exceed
                client expectations while providing meaningful employment opportunities.
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Values</h3>
              <p className="text-gray-700 leading-relaxed">
                Excellence, Integrity, Reliability, Innovation, and Client-Centricity guide
                everything we do, ensuring the highest standards in all our services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive workforce solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border-t-4 border-orange-500">
              <Users className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Facility Management
              </h3>
              <p className="text-gray-600 text-sm">
                Complete workforce solutions for all your operational needs
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border-t-4 border-yellow-500">
              <Building2 className="w-12 h-12 text-yellow-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Flexible Hiring
              </h3>
              <p className="text-gray-600 text-sm">
                Temporary, contract, and permanent staffing options
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border-t-4 border-red-600">
              <Shield className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Security Services
              </h3>
              <p className="text-gray-600 text-sm">
                Professional protocol and personal security solutions
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border-t-4 border-red-700">
              <Coffee className="w-12 h-12 text-red-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Event Support
              </h3>
              <p className="text-gray-600 text-sm">
                Hospitality, catering, and comprehensive event staffing
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-red-700 transition shadow-md"
            >
              View All Services
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Sure Serve</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Committed to excellence in every aspect of service delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Proven Track Record</h3>
                <p className="text-gray-600">
                  Years of experience delivering exceptional workforce solutions
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Qualified Professionals</h3>
                <p className="text-gray-600">
                  Thoroughly vetted and trained staff ready to serve
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Flexible Solutions</h3>
                <p className="text-gray-600">
                  Customized staffing options to match your specific needs
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
                <p className="text-gray-600">
                  Always available to address your concerns and requirements
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Quality Assurance</h3>
                <p className="text-gray-600">
                  Rigorous standards ensure consistent, high-quality service
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <CheckCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Competitive Pricing</h3>
                <p className="text-gray-600">
                  Premium services at rates that deliver exceptional value
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-orange-500 via-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied clients who trust Sure Serve for their workforce needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup?role=applicant"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-orange-600 rounded-lg font-semibold hover:bg-orange-50 transition shadow-lg"
            >
              Find Work
            </Link>
            <Link
              to="/signup?role=employer"
              className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-red-900 rounded-lg font-semibold hover:bg-yellow-300 transition border-2 border-white shadow-lg"
            >
              Hire Staff
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
