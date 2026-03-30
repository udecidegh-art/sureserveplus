import React, { useState } from 'react';
import { Users, Briefcase, Bike, Shield, Sparkles, Coffee, ChevronDown } from 'lucide-react';

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}> = ({ icon, title, description, details }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-8">
        <div className="flex items-center mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-4">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-700 mb-4 leading-relaxed">{description}</p>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center text-blue-600 hover:text-blue-700 font-semibold transition"
        >
          {isExpanded ? 'Show Less' : 'Learn More'}
          <ChevronDown
            className={`ml-2 w-5 h-5 transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
        {isExpanded && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <ul className="space-y-3">
              {details.map((detail, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">•</span>
                  <span className="text-gray-700">{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100">
              Comprehensive workforce solutions tailored to meet your unique business needs
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Sure Serve offers a wide range of professional staffing and facility management services
              designed to help businesses operate efficiently while providing meaningful employment
              opportunities. Our flexible solutions adapt to your specific requirements.
            </p>
          </div>

          <div className="space-y-8">
            <ServiceCard
              icon={<Users className="w-7 h-7 text-white" />}
              title="Facility Management & Workforce Solutions"
              description="Complete workforce solutions for all your operational and facility management needs. We provide skilled, reliable staff to keep your operations running smoothly."
              details={[
                'Cleaners and Housekeeping Staff - Professional cleaning services for offices, residential complexes, and commercial spaces',
                'Gardeners and Landscaping Teams - Expert garden maintenance and landscaping services',
                'Receptionists and Front Desk Personnel - Professional, courteous front-line staff',
                'Office Assistants and Administrative Support - Efficient administrative support for daily operations',
                'Maintenance Technicians - Skilled technicians for facility upkeep and repairs',
                'Drivers and Logistics Support - Reliable transportation and delivery services',
                'Warehouse Staff and Inventory Managers - Efficient warehouse operations and inventory control',
              ]}
            />

            <ServiceCard
              icon={<Briefcase className="w-7 h-7 text-white" />}
              title="Flexible Hiring Options"
              description="We understand that every business has unique staffing needs. Our flexible hiring solutions ensure you get the right talent when you need it."
              details={[
                'Temporary Staffing - Short-term assignments for peak seasons, special projects, or temporary absences',
                'Contract-Based Hiring - Fixed-term contracts for specific durations or project-based work',
                'Permanent Placements - Full-time recruitment for long-term organizational needs',
                'Part-Time Staffing - Flexible part-time options to meet varying workload demands',
                'On-Demand Services - Quick deployment of staff for urgent requirements',
                'Team Hiring - Complete teams assembled for large-scale projects or events',
              ]}
            />

            <ServiceCard
              icon={<Bike className="w-7 h-7 text-white" />}
              title="Skate Riders - Mobile Promotion Services"
              description="Innovative mobile advertising and promotion services using our professional skate riders to amplify your brand visibility in high-traffic areas."
              details={[
                'Brand Ambassadors on Skates - Dynamic mobile promotion for your products and services',
                'Event Promotion - Generate buzz and excitement for upcoming events',
                'Product Launches - High-impact visibility for new product introductions',
                'Flyer Distribution - Efficient distribution in crowded urban areas',
                'Street Marketing Campaigns - Creative guerrilla marketing strategies',
                'Targeted Geographic Coverage - Focus on specific locations for maximum impact',
              ]}
            />

            <ServiceCard
              icon={<Shield className="w-7 h-7 text-white" />}
              title="Protocol & Personal Security Services"
              description="Professional security solutions to ensure safety and maintain order at your premises, events, and for personal protection."
              details={[
                'Security Guards - Trained security personnel for premises protection',
                'Personal Bodyguards - Discreet personal protection services',
                'Event Security - Comprehensive security management for events of all sizes',
                'Access Control - Manage entry and exit points efficiently',
                'Patrol Services - Regular monitoring and surveillance of your facilities',
                'Emergency Response Teams - Rapid response to security incidents',
                'Risk Assessment - Professional security audits and recommendations',
              ]}
            />

            <ServiceCard
              icon={<Sparkles className="w-7 h-7 text-white" />}
              title="Hospitality & Event Support"
              description="Exceptional hospitality staff to ensure your events and daily operations run smoothly with professional service excellence."
              details={[
                'Waiters and Waitresses - Professional table service for restaurants and events',
                'Bartenders - Skilled mixologists and beverage service professionals',
                'Event Ushers - Friendly, professional guidance for event attendees',
                'Hostesses and Greeters - Warm welcome and guest management',
                'Conference Staff - Support for meetings, seminars, and conferences',
                'Banquet Servers - Expert service for large-scale dining events',
                'Valet Parking Attendants - Professional parking services',
              ]}
            />

            <ServiceCard
              icon={<Coffee className="w-7 h-7 text-white" />}
              title="Catering & Breakfast Services"
              description="Comprehensive food service solutions from breakfast deliveries to full-scale catering for events and corporate functions."
              details={[
                'Corporate Breakfast Delivery - Fresh, nutritious breakfast options delivered to your office',
                'Event Catering - Complete catering services for events of all sizes',
                'Menu Planning - Customized menus to suit your preferences and dietary needs',
                'Kitchen Staff - Professional chefs, cooks, and kitchen assistants',
                'Buffet Service - Self-service options for large gatherings',
                'Plated Meal Service - Elegant sit-down dining experiences',
                'Snack and Refreshment Services - Ongoing food service for meetings and workspaces',
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Operations?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let us help you find the perfect staffing solution for your business needs.
              Our team is ready to discuss your requirements and create a customized plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/signup"
                className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Get Started
              </a>
              <a
                href="/contact"
                className="inline-block px-8 py-4 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-400 transition border-2 border-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
