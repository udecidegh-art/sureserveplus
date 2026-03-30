/*
  # Fix Signup Role Insertion
  
  ## Problem
  When users sign up, the INSERT into user_roles fails because:
  1. The user is not yet authenticated when we try to insert their role
  2. The RLS policy requires auth.uid() = user_id, but auth.uid() might not be set yet
  
  ## Solution
  Create a database trigger that automatically creates a user_role entry when a new user
  is created in auth.users. This runs with elevated privileges and bypasses RLS.
  
  ## Changes
  1. Create a function to handle new user creation
  2. Add a trigger on auth.users to automatically insert user_roles
  3. Update the INSERT policy to allow the trigger to work
*/

-- Create function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert with default role of 'applicant'
  -- The actual role will be set via raw_user_meta_data if provided
  INSERT INTO public.user_roles (user_id, role)
  VALUES (
    NEW.id, 
    COALESCE(NEW.raw_user_meta_data->>'role', 'applicant')::public.user_role
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Create trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Update the INSERT policy to be more permissive for the trigger
DROP POLICY IF EXISTS "Users can insert own role" ON user_roles;

-- The trigger handles insertion, but we keep a policy for manual operations if needed
CREATE POLICY "Allow authenticated users to insert own role"
  ON user_roles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
