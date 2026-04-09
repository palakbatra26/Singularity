const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { v4: uuidv4 } = require('uuid');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const insforge = require('./config/insforge');
const https = require('https');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Mock Database for Verification (In a real app, this would be in PostgreSQL/MongoDB)
let verificationRecords = [
    { id: uuidv4(), name: 'John Doe', type: 'Student', status: 'Verified', date: '2026-04-01' },
    { id: uuidv4(), name: 'Jane Smith', type: 'Employee', status: 'Pending', date: '2026-04-05' }
];

// --- AUTH ROUTES ---

app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // In a real app, use insforge.auth.signUp or a custom DB
        // For now, we'll simulate success
        res.status(201).json({ message: 'User registered successfully', user: { name, email } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auth/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        const token = jwt.sign({ email }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '24h' });
        res.json({ message: 'Login successful', token, user: { email } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- VERIFICATION ROUTES (ADMIN ONLY) ---

app.get('/api/admin/verifications', (req, res) => {
    res.json(verificationRecords);
});

app.post('/api/admin/verifications', (req, res) => {
    const { name, type, status } = req.body;
    const newRecord = { id: uuidv4(), name, type, status, date: new Date().toISOString().split('T')[0] };
    verificationRecords.push(newRecord);
    res.status(201).json(newRecord);
});

app.put('/api/admin/verifications/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const record = verificationRecords.find(r => r.id === id);
    if (record) {
        record.status = status;
        res.json(record);
    } else {
        res.status(404).json({ error: 'Record not found' });
    }
});

app.delete('/api/admin/verifications/:id', (req, res) => {
    const { id } = req.params;
    verificationRecords = verificationRecords.filter(r => r.id !== id);
    res.json({ message: 'Deleted successfully' });
});

// --- AI CHAT FUNCTIONS ---

async function callOpenAI(message) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: message }],
            max_tokens: 1000
        });

        const options = {
            hostname: 'api.openai.com',
            path: '/v1/chat/completions',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    if (json.choices && json.choices[0] && json.choices[0].message) {
                        resolve(json.choices[0].message.content);
                    } else if (json.error) {
                        reject(new Error(json.error.message || "OpenAI API Error"));
                    } else {
                        console.error("Unexpected OpenAI Response:", body);
                        reject(new Error("Unexpected response structure from OpenAI"));
                    }
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

async function callClaude(message) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            model: 'claude-3-5-sonnet-20241022',
            max_tokens: 1024,
            messages: [{ role: 'user', content: message }]
        });

        const options = {
            hostname: 'api.anthropic.com',
            path: '/v1/messages',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': process.env.ANTHROPIC_API_KEY,
                'anthropic-version': '2023-06-01'
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    if (json.content && json.content[0] && json.content[0].text) {
                        resolve(json.content[0].text);
                    } else if (json.error) {
                        reject(new Error(json.error.message || "Anthropic API Error"));
                    } else {
                        console.error("Unexpected Claude Response:", body);
                        reject(new Error("Unexpected response structure from Claude"));
                    }
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

async function callGemini(message) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            contents: [{ parts: [{ text: message }] }]
        });

        const options = {
            hostname: 'generativelanguage.googleapis.com',
            path: `/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(body);
                    if (json.candidates && json.candidates[0] && json.candidates[0].content && json.candidates[0].content.parts[0]) {
                        resolve(json.candidates[0].content.parts[0].text);
                    } else if (json.error) {
                        reject(new Error(json.error.message || "Gemini API Error"));
                    } else {
                        console.error("Unexpected Gemini Response:", body);
                        reject(new Error("Unexpected response structure from Gemini"));
                    }
                } catch (e) {
                    reject(e);
                }
            });
        });

        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

// --- INTELLIGENT RESPONSE SYSTEM ---

app.post('/api/chat', async (req, res) => {
    const { message, model } = req.body;
    
    let response = "";
    
    try {
        if (model === 'GPT-4o' || model === 'Primary') {
            response = await callOpenAI(message);
        } else if (model === 'Claude 3.5' || model === 'Creative') {
            response = await callClaude(message);
        } else if (model === 'Gemini Flash' || model === 'Fast') {
            response = await callGemini(message);
        } else {
            // Default to GPT-4o
            response = await callOpenAI(message);
        }
    } catch (error) {
        console.error('AI API Error:', error.message);
        response = `Neural link failure. AI service unavailable: ${error.message}`;
    }

    res.json({ response });
});

app.get('/health', (req, res) => {
    res.json({ status: 'active', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`Singularity Backend running on port ${PORT}`);
});
