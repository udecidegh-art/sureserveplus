import React, { useEffect, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { Users, Plus, Search, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface EmployerProfile {
  id: string;
  company_name: string;
  contact_person: string;
  phone: string | null;
  email: string;
}

interface ApplicantProfile {
  id: string;
  first_name: string;
  qualification: string;
  working_experience: string;
}

export const EmployerDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<EmployerProfile | null>(null);
  const [applicants, setApplicants] = useState<ApplicantProfile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedApplicants, setSelectedApplicants] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showServiceRequest, setShowServiceRequest] = useState(false);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const { data: profileData, error: profileError } = await supabase
        .from('employer_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (profileError) {
        console.error('Error fetching profile:', profileError);
      } else if (!profileData) {
        navigate('/employer/profile-setup');
      } else {
        setProfile(profileData);
      }

      const { data: applicantsData, error: applicantsError } = await supabase
        .from('applicant_profiles')
        .select('id, first_name, qualification, working_experience')
        .eq('status', 'active');

      if (applicantsError) {
        console.error('Error fetching applicants:', applicantsError);
      } else {
        setApplicants(applicantsData || []);
      }

      setLoading(false);
    };

    fetchData();
  }, [user, navigate]);

  const handleSelectApplicant = (id: string) => {
    setSelectedApplicants((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const filteredApplicants = applicants.filter(
    (applicant) =>
      applicant.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.qualification.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{profile.company_name}</h1>
          <p className="text-gray-600">Browse applicants and request services</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Users className="w-6 h-6 mr-2 text-blue-600" />
                  Browse Applicants
                </h2>
                <button
                  onClick={() => setShowServiceRequest(true)}
                  disabled={selectedApplicants.length === 0}
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Request Service
                </button>
              </div>

              <div className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name or qualification..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {filteredApplicants.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No applicants found</p>
                ) : (
                  filteredApplicants.map((applicant) => (
                    <div
                      key={applicant.id}
                      className={`border rounded-lg p-4 cursor-pointer transition ${
                        selectedApplicants.includes(applicant.id)
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                      onClick={() => handleSelectApplicant(applicant.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-gray-900 text-lg">
                              {applicant.first_name}
                            </h3>
                            {selectedApplicants.includes(applicant.id) && (
                              <CheckCircle className="w-5 h-5 text-blue-600" />
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            <span className="font-medium">Qualification:</span>{' '}
                            {applicant.qualification}
                          </p>
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Experience:</span>{' '}
                            {applicant.working_experience.substring(0, 100)}
                            {applicant.working_experience.length > 100 && '...'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Company Profile</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <label className="text-gray-600">Contact Person</label>
                  <p className="font-medium text-gray-900">{profile.contact_person}</p>
                </div>
                <div>
                  <label className="text-gray-600">Email</label>
                  <p className="font-medium text-gray-900">{profile.email}</p>
                </div>
                {profile.phone && (
                  <div>
                    <label className="text-gray-600">Phone</label>
                    <p className="font-medium text-gray-900">{profile.phone}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-md p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Selected Applicants</h3>
              <p className="text-blue-100 mb-4 text-sm">
                {selectedApplicants.length} applicant{selectedApplicants.length !== 1 ? 's' : ''}{' '}
                selected
              </p>
              <p className="text-sm text-blue-100">
                Select applicants and click "Request Service" to submit your hiring request to
                our admin team.
              </p>
            </div>
          </div>
        </div>

        {showServiceRequest && (
          <ServiceRequestModal
            employerId={profile.id}
            selectedApplicants={selectedApplicants}
            onClose={() => setShowServiceRequest(false)}
            onSuccess={() => {
              setShowServiceRequest(false);
              setSelectedApplicants([]);
            }}
          />
        )}
      </div>
    </div>
  );
};

const ServiceRequestModal: React.FC<{
  employerId: string;
  selectedApplicants: string[];
  onClose: () => void;
  onSuccess: () => void;
}> = ({ employerId, selectedApplicants, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    service_type: '',
    duration: '',
    team_type: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { error: insertError } = await supabase.from('service_requests').insert({
        employer_id: employerId,
        service_type: formData.service_type,
        duration: formData.duration,
        team_type: formData.team_type,
        selected_applicants: selectedApplicants,
        notes: formData.notes,
      });

      if (insertError) throw insertError;

      onSuccess();
    } catch (err: any) {
      setError(err.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Service Request</h2>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
            <input
              type="text"
              value={formData.service_type}
              onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Facility Management, Event Support"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
            <input
              type="text"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., 3 months, 1 year"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Team Type</label>
            <input
              type="text"
              value={formData.team_type}
              onChange={(e) => setFormData({ ...formData, team_type: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g., Individual, Small Team, Large Team"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Any additional requirements or notes..."
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
