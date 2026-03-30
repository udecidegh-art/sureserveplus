import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { Users, Building2, FileText, CheckCircle, XCircle, Clock, Download, Calendar, User, MessageSquare } from 'lucide-react';

interface ApplicantProfile {
  id: string;
  user_id: string;
  first_name: string;
  qualification: string;
  working_experience: string;
  cv_url: string | null;
  status: 'submitted' | 'review' | 'interview' | 'active' | 'rejected';
  admin_notes: string | null;
  rejection_reason: string | null;
  interview_scheduled_at: string | null;
  activated_at: string | null;
  created_at: string;
}

interface EmployerProfile {
  id: string;
  company_name: string;
  contact_person: string;
  email: string;
  phone: string | null;
  created_at: string;
}

interface ServiceRequest {
  id: string;
  service_type: string;
  duration: string | null;
  team_type: string | null;
  status: string;
  notes: string | null;
  created_at: string;
  employer_profiles: {
    company_name: string;
  };
}

type Tab = 'applicants' | 'employers' | 'requests';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('applicants');
  const [applicants, setApplicants] = useState<ApplicantProfile[]>([]);
  const [employers, setEmployers] = useState<EmployerProfile[]>([]);
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantProfile | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);

    const [applicantsRes, employersRes, requestsRes] = await Promise.all([
      supabase.from('applicant_profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('employer_profiles').select('*').order('created_at', { ascending: false }),
      supabase
        .from('service_requests')
        .select('*, employer_profiles(company_name)')
        .order('created_at', { ascending: false }),
    ]);

    if (applicantsRes.data) setApplicants(applicantsRes.data);
    if (employersRes.data) setEmployers(employersRes.data);
    if (requestsRes.data) setRequests(requestsRes.data as any);

    setLoading(false);
  };

  const updateApplicantStatus = async (
    id: string,
    status: ApplicantProfile['status'],
    notes?: string,
    rejectionReason?: string
  ) => {
    const updateData: any = { status };

    if (notes !== undefined) {
      updateData.admin_notes = notes;
    }

    if (status === 'rejected' && rejectionReason) {
      updateData.rejection_reason = rejectionReason;
    }

    if (status === 'active') {
      updateData.activated_at = new Date().toISOString();
    }

    const { error } = await supabase.from('applicant_profiles').update(updateData).eq('id', id);

    if (error) {
      console.error('Error updating applicant:', error);
      alert('Error updating applicant status');
      return;
    }

    setSelectedApplicant(null);
    setAdminNotes('');
    setRejectionReason('');
    fetchData();
  };

  const updateRequestStatus = async (id: string, status: string) => {
    await supabase.from('service_requests').update({ status }).eq('id', id);
    fetchData();
  };

  const downloadCV = async (cvUrl: string, applicantName: string) => {
    const { data, error } = await supabase.storage.from('cvs').download(cvUrl);

    if (error) {
      console.error('Error downloading CV:', error);
      return;
    }

    const url = URL.createObjectURL(data);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${applicantName}_CV.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getStatusColor = (status: ApplicantProfile['status']) => {
    switch (status) {
      case 'submitted':
        return 'bg-gray-100 text-gray-800';
      case 'review':
        return 'bg-blue-100 text-blue-800';
      case 'interview':
        return 'bg-yellow-100 text-yellow-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusBadge = (status: ApplicantProfile['status']) => {
    const statusLabels = {
      submitted: 'Submitted',
      review: 'Under Review',
      interview: 'Interview Stage',
      active: 'Active',
      rejected: 'Rejected',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(status)}`}>
        {statusLabels[status]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage applicants, employers, and service requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-md mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('applicants')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition ${
                  activeTab === 'applicants'
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Users className="w-5 h-5 inline mr-2" />
                Applicants ({applicants.length})
              </button>
              <button
                onClick={() => setActiveTab('employers')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition ${
                  activeTab === 'employers'
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Building2 className="w-5 h-5 inline mr-2" />
                Employers ({employers.length})
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition ${
                  activeTab === 'requests'
                    ? 'border-orange-600 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <FileText className="w-5 h-5 inline mr-2" />
                Service Requests ({requests.length})
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'applicants' && (
              <div className="space-y-4">
                {applicants.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No applicants yet</p>
                ) : (
                  applicants.map((applicant) => (
                    <div key={applicant.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-gray-900">
                              {applicant.first_name}
                            </h3>
                            {getStatusBadge(applicant.status)}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-sm text-gray-600">
                                <span className="font-medium">Qualification:</span>{' '}
                                {applicant.qualification}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                <span className="font-medium">Experience:</span>{' '}
                                {applicant.working_experience.length > 100
                                  ? `${applicant.working_experience.substring(0, 100)}...`
                                  : applicant.working_experience}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">
                                <span className="font-medium">Applied:</span>{' '}
                                {new Date(applicant.created_at).toLocaleDateString()}
                              </p>
                              {applicant.activated_at && (
                                <p className="text-sm text-gray-600 mt-1">
                                  <span className="font-medium">Activated:</span>{' '}
                                  {new Date(applicant.activated_at).toLocaleDateString()}
                                </p>
                              )}
                              {applicant.cv_url && (
                                <button
                                  onClick={() => downloadCV(applicant.cv_url!, applicant.first_name)}
                                  className="mt-2 text-sm text-orange-600 hover:text-orange-700 flex items-center font-medium"
                                >
                                  <Download className="w-4 h-4 mr-1" />
                                  Download CV
                                </button>
                              )}
                            </div>
                          </div>

                          {applicant.admin_notes && (
                            <div className="bg-blue-50 p-3 rounded-lg mb-3">
                              <p className="text-sm text-gray-700">
                                <span className="font-medium">Admin Notes:</span> {applicant.admin_notes}
                              </p>
                            </div>
                          )}

                          {applicant.rejection_reason && (
                            <div className="bg-red-50 p-3 rounded-lg mb-3">
                              <p className="text-sm text-red-700">
                                <span className="font-medium">Rejection Reason:</span> {applicant.rejection_reason}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                        {applicant.status === 'submitted' && (
                          <>
                            <button
                              onClick={() => updateApplicantStatus(applicant.id, 'review')}
                              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                            >
                              <User className="w-4 h-4 mr-2" />
                              Move to Review
                            </button>
                            <button
                              onClick={() => {
                                setSelectedApplicant(applicant);
                                setRejectionReason('');
                              }}
                              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </button>
                          </>
                        )}

                        {applicant.status === 'review' && (
                          <>
                            <button
                              onClick={() => updateApplicantStatus(applicant.id, 'interview')}
                              className="flex items-center px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-sm"
                            >
                              <Calendar className="w-4 h-4 mr-2" />
                              Schedule Interview
                            </button>
                            <button
                              onClick={() => {
                                setSelectedApplicant(applicant);
                                setAdminNotes(applicant.admin_notes || '');
                              }}
                              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                            >
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Add Notes
                            </button>
                            <button
                              onClick={() => {
                                setSelectedApplicant(applicant);
                                setRejectionReason('');
                              }}
                              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </button>
                          </>
                        )}

                        {applicant.status === 'interview' && (
                          <>
                            <button
                              onClick={() => updateApplicantStatus(applicant.id, 'active')}
                              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Activate & Publish
                            </button>
                            <button
                              onClick={() => {
                                setSelectedApplicant(applicant);
                                setRejectionReason('');
                              }}
                              className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject
                            </button>
                          </>
                        )}

                        {applicant.status === 'active' && (
                          <div className="flex items-center text-green-700 text-sm">
                            <CheckCircle className="w-5 h-5 mr-2" />
                            <span className="font-medium">Published and available for hire</span>
                          </div>
                        )}

                        {applicant.status === 'rejected' && (
                          <div className="flex items-center text-red-700 text-sm">
                            <XCircle className="w-5 h-5 mr-2" />
                            <span className="font-medium">Application rejected</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'employers' && (
              <div className="space-y-4">
                {employers.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No employers yet</p>
                ) : (
                  employers.map((employer) => (
                    <div key={employer.id} className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        {employer.company_name}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Contact Person:</span>{' '}
                            {employer.contact_person}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            <span className="font-medium">Email:</span> {employer.email}
                          </p>
                        </div>
                        <div>
                          {employer.phone && (
                            <p className="text-sm text-gray-600">
                              <span className="font-medium">Phone:</span> {employer.phone}
                            </p>
                          )}
                          <p className="text-sm text-gray-600 mt-1">
                            <span className="font-medium">Joined:</span>{' '}
                            {new Date(employer.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="space-y-4">
                {requests.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No service requests yet</p>
                ) : (
                  requests.map((request) => (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {request.service_type}
                          </h3>
                          <p className="text-sm text-gray-600 mb-1">
                            <span className="font-medium">Company:</span>{' '}
                            {request.employer_profiles.company_name}
                          </p>
                          {request.duration && (
                            <p className="text-sm text-gray-600 mb-1">
                              <span className="font-medium">Duration:</span> {request.duration}
                            </p>
                          )}
                          {request.team_type && (
                            <p className="text-sm text-gray-600 mb-1">
                              <span className="font-medium">Team Type:</span> {request.team_type}
                            </p>
                          )}
                          {request.notes && (
                            <p className="text-sm text-gray-600 mt-2">
                              <span className="font-medium">Notes:</span> {request.notes}
                            </p>
                          )}
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            request.status === 'completed'
                              ? 'bg-green-100 text-green-800'
                              : request.status === 'in_progress'
                              ? 'bg-blue-100 text-blue-800'
                              : request.status === 'cancelled'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {request.status.replace('_', ' ')}
                        </span>
                      </div>

                      <div className="flex space-x-3 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => updateRequestStatus(request.id, 'in_progress')}
                          disabled={request.status === 'in_progress'}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 text-sm"
                        >
                          In Progress
                        </button>
                        <button
                          onClick={() => updateRequestStatus(request.id, 'completed')}
                          disabled={request.status === 'completed'}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50 text-sm"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => updateRequestStatus(request.id, 'cancelled')}
                          disabled={request.status === 'cancelled'}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50 text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedApplicant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {rejectionReason !== undefined ? 'Reject Application' : 'Add Admin Notes'}
            </h3>

            {rejectionReason !== undefined ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rejection Reason *
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Provide a reason for rejection..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      if (!rejectionReason.trim()) {
                        alert('Please provide a rejection reason');
                        return;
                      }
                      updateApplicantStatus(selectedApplicant.id, 'rejected', undefined, rejectionReason);
                    }}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-medium"
                  >
                    Confirm Rejection
                  </button>
                  <button
                    onClick={() => {
                      setSelectedApplicant(null);
                      setRejectionReason('');
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Notes
                  </label>
                  <textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Add notes about this application..."
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      updateApplicantStatus(selectedApplicant.id, selectedApplicant.status, adminNotes);
                    }}
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Save Notes
                  </button>
                  <button
                    onClick={() => {
                      setSelectedApplicant(null);
                      setAdminNotes('');
                    }}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
