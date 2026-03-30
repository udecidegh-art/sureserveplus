import React from 'react';
import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">About Sure Serve</h1>
            <p className="text-xl text-blue-100">
              Your trusted partner in workforce solutions and facility management
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <div className="prose prose-lg text-gray-700 space-y-4">
              <p className="leading-relaxed">
                Sure Serve is a premier workforce solutions and facility management company dedicated to
                delivering reliable, professional services across diverse industries. We specialize in
                providing comprehensive staffing solutions, from temporary and contract-based hiring to
                permanent placements, catering to the unique needs of businesses of all sizes.
              </p>
              <p className="leading-relaxed">
                Our extensive portfolio includes facility management, hospitality services, event support,
                security solutions, and innovative mobile promotion through our Skate Riders program. With
                a commitment to excellence and a client-centric approach, Sure Serve has become synonymous
                with quality, reliability, and innovation in the workforce industry.
              </p>
              <p className="leading-relaxed">
                We pride ourselves on our ability to understand and adapt to the evolving needs of our
                clients while maintaining the highest standards of service delivery. Our team of experienced
                professionals works tirelessly to ensure that every interaction exceeds expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be the leading provider of workforce solutions, setting the standard for excellence,
                reliability, and innovation in service delivery across all sectors. We envision a future
                where businesses thrive with the right talent, and individuals find meaningful opportunities
                to grow and succeed.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To deliver exceptional workforce and facility management services that exceed client
                expectations while providing meaningful employment opportunities. We are committed to
                building lasting partnerships based on trust, integrity, and mutual success.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Excellence:</strong> Striving for the highest quality in every service</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Integrity:</strong> Honesty and transparency in all dealings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Reliability:</strong> Consistent delivery of promises made</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Innovation:</strong> Continuous improvement and adaptation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Client-Centricity:</strong> Putting client needs first</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Objectives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Deliver Superior Service
                </h3>
                <p className="text-gray-700">
                  Provide high-quality workforce and facility management solutions that consistently
                  meet and exceed client expectations.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Empower Our Workforce
                </h3>
                <p className="text-gray-700">
                  Create opportunities for professional growth and development for all our staff members
                  through comprehensive training and support.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Drive Innovation
                </h3>
                <p className="text-gray-700">
                  Continuously improve our processes and adopt innovative solutions to stay ahead in
                  the rapidly evolving workforce industry.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Build Lasting Partnerships
                </h3>
                <p className="text-gray-700">
                  Foster long-term relationships with clients, employees, and stakeholders based on
                  trust, reliability, and mutual success.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Expand Service Reach
                </h3>
                <p className="text-gray-700">
                  Broaden our service offerings and geographic presence to serve a wider range of
                  industries and clients.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Maintain Excellence
                </h3>
                <p className="text-gray-700">
                  Uphold the highest standards in recruitment, training, and service delivery to ensure
                  quality across all operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Journey</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of a company that values excellence, integrity, and innovation. Whether you're
            looking to hire or seeking employment, Sure Serve is here for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Get Started Today
            </a>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition border-2 border-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
