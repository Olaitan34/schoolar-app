-- =====================================================
-- FIX: Add missing RLS policy for user_skills
-- =====================================================

-- Drop existing policies
DROP POLICY IF EXISTS "Users can view own skills" ON user_skills;
DROP POLICY IF EXISTS "Users can insert own skills" ON user_skills;
DROP POLICY IF EXISTS "Users can update own skills" ON user_skills;
DROP POLICY IF EXISTS "Users can delete own skills" ON user_skills;

-- Create policies for user_skills
CREATE POLICY "Users can view own skills"
  ON user_skills FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own skills"
  ON user_skills FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own skills"
  ON user_skills FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own skills"
  ON user_skills FOR DELETE
  USING (user_id = auth.uid());
