/*
  # Create Admin User Function

  ## Overview
  Creates a database function that allows creating an admin user account.
  This function can be called to set up the initial admin access.

  ## Changes Made

  ### New Functions
  - `create_admin_user` - Function to create an admin user and assign admin role
    - Takes email and user_id as parameters
    - Creates entry in user_roles table with 'admin' role
    - Can only be called by existing admins or on empty user_roles table

  ## Security
  - Function checks if caller is admin before allowing creation
  - Special case: allows creation if no users exist (bootstrap scenario)
*/

-- Create function to add admin role to a user
CREATE OR REPLACE FUNCTION create_admin_user(user_email text, user_uuid uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Check if user_roles table is empty (first time setup) OR if caller is already an admin
  IF NOT EXISTS (SELECT 1 FROM user_roles) OR 
     EXISTS (SELECT 1 FROM user_roles WHERE user_id = auth.uid() AND role = 'admin') THEN
    
    -- Insert or update the user role to admin
    INSERT INTO user_roles (user_id, role)
    VALUES (user_uuid, 'admin')
    ON CONFLICT (user_id) 
    DO UPDATE SET role = 'admin';
    
  ELSE
    RAISE EXCEPTION 'Unauthorized: Only admins can create admin users';
  END IF;
END;
$$;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION create_admin_user(text, uuid) TO authenticated;
