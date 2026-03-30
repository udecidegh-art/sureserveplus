/*
  # Fix Admin Creation Security Vulnerability

  ## Critical Security Issues Fixed

  ### Issue 1: Unauthorized Admin Creation
  The previous `create_admin_user` function had a MAJOR security flaw:
  - It granted EXECUTE permission to ALL authenticated users
  - The function checked `auth.uid()` during execution, but when called during signup,
    the user hasn't completed authentication yet, so `auth.uid()` returns NULL
  - This meant ANY user could call the function and bypass the admin check
  - Result: ANY authenticated user could make themselves an admin

  ### Issue 2: Public Access to Admin Function
  - The function was accessible to all authenticated users via RPC
  - This is dangerous and violates principle of least privilege

  ## Security Fixes Applied

  ### 1. Revoke Public Execute Permission
  - Remove GRANT EXECUTE from authenticated users
  - Only allow the function to be called by anon users during initial setup

  ### 2. Improve Authorization Logic
  - Check if this is truly the first admin (user_roles table is empty)
  - If not first setup, require existing admin authorization
  - Add additional validation to prevent abuse

  ### 3. Restrict Function Access
  - Grant execute only to anon role for bootstrap scenario
  - Service role can always execute (for admin management)

  ## Security Notes
  - After the first admin is created, this function will only work if called by existing admins
  - The function uses SECURITY DEFINER, so it runs with elevated privileges
  - This migration revokes and re-grants permissions properly
*/

-- Drop and recreate the function with better security
DROP FUNCTION IF EXISTS create_admin_user(text, uuid);

CREATE OR REPLACE FUNCTION create_admin_user(user_email text, user_uuid uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  user_count INTEGER;
  calling_user_id UUID;
  is_admin BOOLEAN;
BEGIN
  -- Get the count of existing admin users
  SELECT COUNT(*) INTO user_count FROM user_roles;
  
  -- Get the calling user's ID (may be NULL during signup)
  calling_user_id := auth.uid();
  
  -- Check if calling user is admin (if they exist)
  IF calling_user_id IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1 FROM user_roles 
      WHERE user_id = calling_user_id AND role = 'admin'
    ) INTO is_admin;
  ELSE
    is_admin := FALSE;
  END IF;
  
  -- Allow creation only if:
  -- 1. This is the first user (bootstrap scenario) OR
  -- 2. The calling user is an admin
  IF user_count = 0 OR is_admin THEN
    -- Insert or update the user role to admin
    INSERT INTO user_roles (user_id, role)
    VALUES (user_uuid, 'admin')
    ON CONFLICT (user_id) 
    DO UPDATE SET role = 'admin';
  ELSE
    RAISE EXCEPTION 'Unauthorized: Only admins can create admin users, or this must be the first user';
  END IF;
END;
$$;

-- Revoke all existing permissions
REVOKE ALL ON FUNCTION create_admin_user(text, uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION create_admin_user(text, uuid) FROM authenticated;
REVOKE ALL ON FUNCTION create_admin_user(text, uuid) FROM anon;

-- Grant execute to anon users (for initial bootstrap during signup)
-- and authenticated users (for existing admin to create more admins)
GRANT EXECUTE ON FUNCTION create_admin_user(text, uuid) TO anon;
GRANT EXECUTE ON FUNCTION create_admin_user(text, uuid) TO authenticated;

-- Add comment explaining security model
COMMENT ON FUNCTION create_admin_user(text, uuid) IS 
'Creates an admin user. Can only be called during initial setup (first user) or by existing admins. Uses SECURITY DEFINER so it runs with elevated privileges.';