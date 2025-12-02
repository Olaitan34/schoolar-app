-- Add proof columns to completed_quests
ALTER TABLE completed_quests 
ADD COLUMN proof_url TEXT,
ADD COLUMN verification_status TEXT DEFAULT 'pending' CHECK (verification_status IN ('pending', 'approved', 'rejected')),
ADD COLUMN verifier_id UUID REFERENCES users(id);

-- Create storage bucket for quest proofs
INSERT INTO storage.buckets (id, name, public) 
VALUES ('quest-proofs', 'quest-proofs', true);

-- Policy: Users can upload proofs
CREATE POLICY "Users can upload quest proofs"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'quest-proofs' AND auth.uid() = owner );

-- Policy: Anyone can view proofs (public)
CREATE POLICY "Anyone can view quest proofs"
ON storage.objects FOR SELECT
USING ( bucket_id = 'quest-proofs' );
