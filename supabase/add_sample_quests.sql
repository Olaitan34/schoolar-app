-- =====================================================
-- Add sample quests to the database
-- =====================================================

-- Insert sample quests with proper UUIDs
INSERT INTO quests (id, title, description, status, difficulty, impact_reward, deadline, created_at) VALUES
  (
    gen_random_uuid(),
    'Climate Action Research Project',
    'Research and document local climate change impacts in your community. Create a comprehensive report with data and recommendations.',
    'active',
    'intermediate',
    450,
    NOW() + INTERVAL '14 days',
    NOW()
  ),
  (
    gen_random_uuid(),
    'Community Garden Initiative',
    'Design and implement sustainable urban gardens across multiple neighborhoods. Focus on organic farming and community engagement.',
    'active',
    'beginner',
    320,
    NOW() + INTERVAL '21 days',
    NOW()
  ),
  (
    gen_random_uuid(),
    'Renewable Energy Workshop',
    'Organize workshops to teach students about solar and wind energy. Build small-scale renewable energy models.',
    'recruiting',
    'advanced',
    500,
    NOW() + INTERVAL '30 days',
    NOW()
  );
