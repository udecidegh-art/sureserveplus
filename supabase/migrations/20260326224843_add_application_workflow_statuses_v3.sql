/*
  # Add Application Workflow Statuses

  ## Overview
  Updates the applicant_profiles table to support a complete application workflow:
  submitted -> review -> interview -> active (published for hiring)

  ## Changes Made

  ### Modified Tables
  
  #### `applicant_profiles`
  - Updated `status` field to support new workflow stages:
    - 'submitted' - Initial application submitted by applicant
    - 'review' - Application under admin review
    - 'interview' - Applicant passed review, scheduled for interview
    - 'active' - Applicant passed interview, published on platform for hiring
    - 'rejected' - Application rejected at any stage
  - Added `admin_notes` column for admin comments during review
  - Added `rejection_reason` column for transparency when rejecting applicants
  - Added `interview_scheduled_at` for tracking interview dates
  - Added `activated_at` timestamp for when applicant became active

  ## Security
  - Existing RLS policies maintained
  - Admins can update status and notes
  - Applicants can view their own status
  - Employers can only see 'active' applicants
*/

-- Add new columns for workflow management first
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applicant_profiles' AND column_name = 'admin_notes'
  ) THEN
    ALTER TABLE applicant_profiles ADD COLUMN admin_notes text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applicant_profiles' AND column_name = 'rejection_reason'
  ) THEN
    ALTER TABLE applicant_profiles ADD COLUMN rejection_reason text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applicant_profiles' AND column_name = 'interview_scheduled_at'
  ) THEN
    ALTER TABLE applicant_profiles ADD COLUMN interview_scheduled_at timestamptz;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'applicant_profiles' AND column_name = 'activated_at'
  ) THEN
    ALTER TABLE applicant_profiles ADD COLUMN activated_at timestamptz;
  END IF;
END $$;

-- Drop the existing status constraint
ALTER TABLE applicant_profiles 
  DROP CONSTRAINT IF EXISTS applicant_profiles_status_check;

-- Update existing data to match new status values (before adding new constraint)
UPDATE applicant_profiles 
SET status = 'submitted' 
WHERE status = 'pending';

UPDATE applicant_profiles 
SET status = 'active', activated_at = updated_at
WHERE status = 'approved';

-- Add new status constraint with updated workflow stages
ALTER TABLE applicant_profiles
  ADD CONSTRAINT applicant_profiles_status_check 
  CHECK (status IN ('submitted', 'review', 'interview', 'active', 'rejected'));

-- Update default status to 'submitted'
ALTER TABLE applicant_profiles
  ALTER COLUMN status SET DEFAULT 'submitted';

-- Update the employer policy to only show 'active' applicants
DROP POLICY IF EXISTS "Employers can view limited applicant info" ON applicant_profiles;

CREATE POLICY "Employers can view active applicants"
  ON applicant_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_roles
      WHERE user_id = auth.uid() AND role = 'employer'
    ) AND status = 'active'
  );

-- Create index for status filtering
CREATE INDEX IF NOT EXISTS idx_applicant_profiles_status ON applicant_profiles(status);
