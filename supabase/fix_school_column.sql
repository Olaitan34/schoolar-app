-- =====================================================
-- FIX: Change school_id to school (text field)
-- Drop dependent policies first
-- =====================================================

-- 1. Drop policies that depend on school_id
DROP POLICY IF EXISTS "Users can view relevant quests" ON quests;
DROP POLICY IF EXISTS "Users can view all quests" ON quests;
DROP POLICY IF EXISTS "Users can view own school members" ON users;

-- 2. Add new school column (text)
ALTER TABLE users ADD COLUMN IF NOT EXISTS school_name TEXT;

-- 3. Copy existing school data if any
UPDATE users 
SET school_name = (SELECT name FROM schools WHERE schools.id = users.school_id)
WHERE school_id IS NOT NULL;

-- 4. Drop the foreign key constraint (if exists)
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_school_id_fkey;

-- 5. Drop the old school_id column with CASCADE
ALTER TABLE users DROP COLUMN IF EXISTS school_id CASCADE;

-- 6. Rename school_name to school for simplicity
ALTER TABLE users RENAME COLUMN school_name TO school;

-- 7. Recreate the quest viewing policy (simplified - users can view all quests)
CREATE POLICY "Users can view all quests"
  ON quests FOR SELECT
  USING (true);
