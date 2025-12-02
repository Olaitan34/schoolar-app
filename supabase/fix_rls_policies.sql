-- =====================================================
-- FIX: Remove problematic RLS policies and create simpler ones
-- =====================================================

-- Drop all existing policies on users table
DROP POLICY IF EXISTS "Users can view own school members" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can insert own profile" ON users;
DROP POLICY IF EXISTS "Enable insert for service role" ON users;

-- Create simple, non-recursive policies

-- 1. Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  USING (id = auth.uid());

-- 2. Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- 3. Allow inserts for authenticated users (for signup)
CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  WITH CHECK (id = auth.uid());

-- 4. Allow service role to insert (for trigger)
CREATE POLICY "Service role can insert"
  ON users FOR INSERT
  WITH CHECK (true);
