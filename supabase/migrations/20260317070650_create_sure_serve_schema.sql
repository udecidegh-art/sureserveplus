/*
  # Sure Serve Platform Database Schema

  ## Overview
  Creates a complete database schema for the Sure Serve workforce platform with three user types:
  Applicants, Employers, and Admins.

  ## New Tables
  
  ### `user_roles`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `role` (text: 'applicant', 'employer', 'admin')
  - `created_at` (timestamptz)
  
  ### `applicant_profiles`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `first_name` (text)
  - `qualification` (text)
  - `working_experience` (text)
  - `cv_url` (text, path to uploaded CV)
  - `status` (text: 'pending', 'approved', 'rejected')
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `employer_profiles`
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `company_name` (text)
  - `contact_person` (text)
  - `phone` (text)
  - `email` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `service_requests`
  - `id` (uuid, primary key)
  - `employer_id` (uuid, references employer_profiles)
  - `service_type` (text)
  - `duration` (text)
  - `team_type` (text)
  - `selected_applicants` (uuid[], array of applicant IDs)
  - `status` (text: 'pending', 'in_progress', 'completed', 'cancelled')
  - `notes` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)
  
  ### `messages`
  - `id` (uuid, primary key)
  - `sender_id` (uuid, references auth.users)
  - `receiver_id` (uuid, references auth.users)
  - `content` (text)
  - `read` (boolean)
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Applicants can only see/edit their own profiles
  - Employers can see limited applicant info and manage their own requests
  - Admins have full access to all data
  - Messages are private between sender and receiver
*/

-- Create user_roles table
CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role text NOT NULL CHECK (role IN ('applicant', 'employer', 'admin')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- Create applicant_profiles table
CREATE TABLE IF NOT EXISTS applicant_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  first_name text NOT NULL,
  qualification text NOT NULL,
  working_experience text NOT NULL,
  cv_url text,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE applicant_profiles ENABLE ROW LEVEL SECURITY;

-- Create employer_profiles table
CREATE TABLE IF NOT EXISTS employer_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  company_name text NOT NULL,
  contact_person text NOT NULL,
  phone text,
  email text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE employer_profiles ENABLE ROW LEVEL SECURITY;

-- Create service_requests table
CREATE TABLE IF NOT EXISTS service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid REFERENCES employer_profiles(id) ON DELETE CASCADE NOT NULL,
  service_type text NOT NULL,
  duration text,
  team_type text,
  selected_applicants uuid[],
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  receiver_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_roles
CREATE POLICY "Users can view own role"
  ON user_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
  ON user_roles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for applicant_profiles
CREATE POLICY "Applicants can view own profile"
  ON applicant_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Applicants can update own profile"
  ON applicant_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Applicants can insert own profile"
  ON applicant_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Employers can view limited applicant info"
  ON applicant_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'employer'
    ) AND status = 'approved'
  );

CREATE POLICY "Admins can view all applicant profiles"
  ON applicant_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all applicant profiles"
  ON applicant_profiles FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for employer_profiles
CREATE POLICY "Employers can view own profile"
  ON employer_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Employers can update own profile"
  ON employer_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Employers can insert own profile"
  ON employer_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all employer profiles"
  ON employer_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for service_requests
CREATE POLICY "Employers can view own requests"
  ON service_requests FOR SELECT
  TO authenticated
  USING (
    employer_id IN (
      SELECT id FROM employer_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Employers can create requests"
  ON service_requests FOR INSERT
  TO authenticated
  WITH CHECK (
    employer_id IN (
      SELECT id FROM employer_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Employers can update own requests"
  ON service_requests FOR UPDATE
  TO authenticated
  USING (
    employer_id IN (
      SELECT id FROM employer_profiles WHERE user_id = auth.uid()
    )
  )
  WITH CHECK (
    employer_id IN (
      SELECT id FROM employer_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all service requests"
  ON service_requests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all service requests"
  ON service_requests FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- RLS Policies for messages
CREATE POLICY "Users can view messages they sent"
  ON messages FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_id);

CREATE POLICY "Users can view messages sent to them"
  ON messages FOR SELECT
  TO authenticated
  USING (auth.uid() = receiver_id);

CREATE POLICY "Users can send messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update messages sent to them"
  ON messages FOR UPDATE
  TO authenticated
  USING (auth.uid() = receiver_id)
  WITH CHECK (auth.uid() = receiver_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_applicant_profiles_user_id ON applicant_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_employer_profiles_user_id ON employer_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_service_requests_employer_id ON service_requests(employer_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);