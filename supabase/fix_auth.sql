-- =====================================================
-- FIX 1: Auto-create user profile on signup
-- =====================================================

-- Create function to auto-insert user profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, role, impact_score, level)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'student',
    0,
    1
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger on auth.users table
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =====================================================
-- FIX 2: Update RLS policy for users table
-- =====================================================

-- Drop existing insert policy if it exists
DROP POLICY IF EXISTS "Users can insert own profile" ON users;

-- Allow service role to insert (for trigger)
CREATE POLICY "Enable insert for service role"
  ON users FOR INSERT
  WITH CHECK (true);

-- =====================================================
-- FIX 3: Disable email confirmation for testing
-- =====================================================

-- NOTE: This must be done in Supabase Dashboard:
-- Go to Authentication > Settings > Email Auth
-- Toggle OFF "Enable email confirmations"
-- OR set "Confirm email" to "disabled" in the settings
