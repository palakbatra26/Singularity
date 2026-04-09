-- Singularity DB Schema utilizing InsForge MCP

-- 1. Create conversations table for AI Chat History
CREATE TABLE conversations (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    title TEXT NOT NULL,
    model TEXT DEFAULT 'gpt-4o',
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS & Apply Policies
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own conversations" 
ON conversations FOR ALL USING (auth.uid() = user_id);

-- 2. Create messages table for dialogue
CREATE TABLE messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL, -- 'user', 'assistant', 'system'
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS & Apply Policies
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own messages" 
ON messages FOR ALL USING (
    EXISTS (SELECT 1 FROM conversations c WHERE c.id = messages.conversation_id AND c.user_id = auth.uid())
);

-- 3. Create absorbed_knowledge table for files/urls logic
CREATE TABLE absorbed_knowledge (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id),
    source_type TEXT NOT NULL, -- 'file' or 'url'
    source_url TEXT,
    summary TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS & Apply Policies
ALTER TABLE absorbed_knowledge ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own knowledge" 
ON absorbed_knowledge FOR ALL USING (auth.uid() = user_id);
