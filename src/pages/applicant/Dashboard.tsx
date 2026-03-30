import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { User, FileText, CheckCircle, Clock, XCircle, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ApplicantProfile {
  id: string;
  first_name: string;
  qualification: string;
  working_experience: string;
  cv_url: string | null;
  status: string;
}

export const ApplicantDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ApplicantProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from('applicant_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        console.error('Error fetching profile:', error);
      } else if (!data) {
        navigate('/applicant/profile-setup');
      } else {
        setProfile(data);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!profile) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'rejected':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-5 h-5" />;
      case 'pending':
        return <Clock className="w-5 h-5" />;
      case 'rejected':
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome, {profile.first_name}!
          </h1>
          <p className="text-gray-600">Manage your profile and track your applications</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Profile Information</h2>
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${getStatusColor(profile.status)}`}>
                  {getStatusIcon(profile.status)}
                  <span className="font-semibold capitalize">{profile.status}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
                  <p className="text-gray-900 font-medium">{profile.first_name}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Qualification
                  </label>
                  <p className="text-gray-900">{profile.qualification}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Working Experience
                  </label>
                  <p className="text-gray-900 whitespace-pre-wrap">{profile.working_experience}</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">CV</label>
                  {profile.cv_url ? (
                    <div className="flex items-center space-x-2 text-blue-600">
                      <FileText className="w-5 h-5" />
                      <span>CV Uploaded</span>
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No CV uploaded</p>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Status</h2>
              {profile.status === 'pending' && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800">
                    Your profile is currently under review. We'll notify you once an admin has
                    reviewed your application.
                  </p>
                </div>
              )}
              {profile.status === 'approved' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800">
                    Congratulations! Your profile has been approved. Employers can now view your
                    profile and contact you for opportunities.
                  </p>
                </div>
              )}
              {profile.status === 'rejected' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800">
                    Unfortunately, your application was not approved at this time. Please contact
                    our support team for more information.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Profile Visibility</h3>
                  <p className="text-sm text-gray-600">
                    {profile.status === 'approved' ? 'Visible to employers' : 'Not visible yet'}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-md p-6 text-white">
              <MessageSquare className="w-12 h-12 mb-4 opacity-80" />
              <h3 className="text-xl font-bold mb-2">Need Help?</h3>
              <p className="text-blue-100 mb-4 text-sm">
                Contact our admin team if you have any questions about your application.
              </p>
              <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
