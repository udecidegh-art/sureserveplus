/*
  # Fix Infinite Recursion in user_roles Policies
  
  ## Problem
  The "Admins can view all roles" policy creates infinite recursion because it queries
  the same table (user_roles) that it's protecting.
  
  ## Solution
  Remove the recursive admin policy. The "Users can view own role" policy is sufficient
  for normal operations. Admin functionality can be handled through service role or
  by storing admin status in JWT claims if needed in the future.
  
  ## Changes
  - Drop the problematic "Admins can view all roles" policy
  - Keep "Users can view own role" policy which works correctly
*/

-- Drop the problematic policy
DROP POLICY IF EXISTS "Admins can view all roles" ON user_roles;

-- Note: If admin access is needed in the future, use one of these approaches:
-- 1. Use service role key for admin operations
-- 2. Store admin status in auth.users metadata and check auth.jwt()
-- 3. Create a separate admin_users table that doesn't self-reference
