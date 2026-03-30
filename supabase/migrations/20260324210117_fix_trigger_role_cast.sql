/*
  # Fix Trigger Role Cast Error
  
  ## Problem
  The trigger function was trying to cast the role to public.user_role enum type,
  but the role column is actually TEXT, not an enum. This caused "Database error 
  saving new user" during signup.
  
  ## Solution
  Update the trigger function to work with TEXT type and add proper validation.
  
  ## Changes
  - Update handle_new_user() function to use TEXT instead of enum cast
  - Add validation to ensure only valid roles are inserted
*/

-- Update the function to handle TEXT type correctly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  user_role_value TEXT;
BEGIN
  -- Get the role from user metadata, default to 'applicant'
  user_role_value := COALESCE(NEW.raw_user_meta_data->>'role', 'applicant');
  
  -- Validate the role is one of the allowed values
  IF user_role_value NOT IN ('applicant', 'employer', 'admin') THEN
    user_role_value := 'applicant';
  END IF;
  
  -- Insert the user role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, user_role_value);
  
  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't block user creation
    RAISE WARNING 'Error creating user role: %', SQLERRM;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
