export type UserRole = 'applicant' | 'employer' | 'admin';
export type ApplicantStatus = 'pending' | 'approved' | 'rejected';
export type ServiceRequestStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Database {
  public: {
    Tables: {
      user_roles: {
        Row: {
          id: string;
          user_id: string;
          role: UserRole;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          role: UserRole;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          role?: UserRole;
          created_at?: string;
        };
      };
      applicant_profiles: {
        Row: {
          id: string;
          user_id: string;
          first_name: string;
          qualification: string;
          working_experience: string;
          cv_url: string | null;
          status: ApplicantStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          first_name: string;
          qualification: string;
          working_experience: string;
          cv_url?: string | null;
          status?: ApplicantStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          first_name?: string;
          qualification?: string;
          working_experience?: string;
          cv_url?: string | null;
          status?: ApplicantStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      employer_profiles: {
        Row: {
          id: string;
          user_id: string;
          company_name: string;
          contact_person: string;
          phone: string | null;
          email: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          company_name: string;
          contact_person: string;
          phone?: string | null;
          email: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          company_name?: string;
          contact_person?: string;
          phone?: string | null;
          email?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      service_requests: {
        Row: {
          id: string;
          employer_id: string;
          service_type: string;
          duration: string | null;
          team_type: string | null;
          selected_applicants: string[] | null;
          status: ServiceRequestStatus;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employer_id: string;
          service_type: string;
          duration?: string | null;
          team_type?: string | null;
          selected_applicants?: string[] | null;
          status?: ServiceRequestStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employer_id?: string;
          service_type?: string;
          duration?: string | null;
          team_type?: string | null;
          selected_applicants?: string[] | null;
          status?: ServiceRequestStatus;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          content: string;
          read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          sender_id: string;
          receiver_id: string;
          content: string;
          read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          sender_id?: string;
          receiver_id?: string;
          content?: string;
          read?: boolean;
          created_at?: string;
        };
      };
    };
  };
}
