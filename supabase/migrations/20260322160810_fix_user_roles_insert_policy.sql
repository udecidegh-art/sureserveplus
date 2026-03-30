/*
  # Fix user_roles INSERT Policy
  
  ## Changes
  - Add INSERT policy for user_roles table to allow authenticated users to create their own role entry
  
  ## Security
  - Users can only insert a role for themselves (auth.uid() = user_id)
  - This prevents users from creating role entries for other users
*/

-- Add INSERT policy for user_roles
CREATE POLICY "Users can insert own role"
  ON user_roles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);
