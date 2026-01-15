import express from 'express';
import { config } from 'dotenv';
import cors from 'cors';
import { OpenAI } from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

config();
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(cors());

const openaiApiKey = process.env.OPENAI_API_KEY || '';
const openaiModel = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const openaiClient = openaiApiKey ? new OpenAI({ apiKey: openaiApiKey }) : null;

const googleApiKey = process.env.GOOGLE_API_KEY || '';
// Default to a widely supported Gemini text model for v1beta
const geminiModelName = process.env.GEMINI_MODEL || 'gemini-1.0-pro';
const geminiClient = googleApiKey ? new GoogleGenerativeAI(googleApiKey) : null;

function normalizeGeminiModel(name) {
  if (!name) return 'gemini-1.0-pro';
  // Map 1.5 aliases to 1.0-pro for v1beta compatibility
  if (name.startsWith('gemini-1.5-flash')) return 'gemini-1.0-pro';
  if (name.startsWith('gemini-1.5-pro')) return 'gemini-1.0-pro';
  // Older alias mapping
  if (name === 'gemini-pro') return 'gemini-1.0-pro';
  return name;
}

function mockPersona(input) {
  return {
    name: 'Alex, the Time-Strapped Achiever',
    goals: ['Stay organized', 'Reduce decision fatigue', 'Hit weekly targets'],
    painPoints: ['Overloaded schedules', 'Fragmented tools', 'Context switching'],
    behaviors: ['Mobile-first', 'Batch tasks', 'Seeks automation']
  };
}

function mockJourney(input) {
  return {
    steps: [
      { actions: 'Discover solution via peer or app store', painPoints: 'Skepticism about yet another tool', opportunities: 'Show quick value with demos' },
      { actions: 'Onboarding + import essentials', painPoints: 'Time spent configuring', opportunities: 'Smart defaults + guided setup' },
      { actions: 'Daily use: capture, prioritize, execute', painPoints: 'Noise + interruptions', opportunities: 'Focus mode + clear feedback loops' },
      { actions: 'Review outcomes weekly', painPoints: 'Hard to measure progress', opportunities: 'Visual progress + nudges' }
    ]
  };
}

function mockFeatures(input) {
  return [
    { name: 'Smart Intake', description: 'Auto-classify and tag incoming items.', rationale: 'Reduce friction at entry points.' },
    { name: 'Focus Blocks', description: 'Time-boxed sessions with distraction controls.', rationale: 'Combat context switching.' },
    { name: 'Priority Radar', description: 'Adaptive prioritization based on goals.', rationale: 'Aligns actions to outcomes.' },
    { name: 'Weekly Review', description: 'Summaries and insights.', rationale: 'Supports reflection and iteration.' },
    { name: 'Template Library', description: 'Starter patterns for common workflows.', rationale: 'Accelerates setup.' }
  ];
}

async function chatJSON(messages) {
  if (!openaiClient) throw new Error('No OpenAI key set; using mock mode.');
  const resp = await openaiClient.chat.completions.create({
    model: openaiModel,
    messages,
    response_format: { type: 'json_object' }
  });
  const content = resp.choices?.[0]?.message?.content || '{}';
  return JSON.parse(content);
}

async function geminiJSON(prompt) {
  if (!geminiClient) throw new Error('No Google API key set; using mock mode.');
  let modelName = normalizeGeminiModel(geminiModelName);
  let model = geminiClient.getGenerativeModel({ model: modelName });
  let resp;
  try {
    // Simpler call for broader compatibility across SDK versions
    resp = await model.generateContent(prompt);
  } catch (e) {
    // Fallback to gemini-1.0-pro if unsupported
    if (modelName !== 'gemini-1.0-pro') {
      modelName = 'gemini-1.0-pro';
      model = geminiClient.getGenerativeModel({ model: modelName });
      resp = await model.generateContent(prompt);
    } else {
      throw e;
    }
  }
  const text = await resp.response.text();
  try {
    return JSON.parse(text);
  } catch {
    // Try to extract JSON block if extra commentary sneaks in
    const match = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (match) return JSON.parse(match[0]);
    throw new Error('Gemini did not return valid JSON.');
  }
}

app.post('/api/generate', async (req, res) => {
  const { action, input, current } = req.body || {};
  try {
    // Provider selection
    const provider = openaiClient ? 'openai' : geminiClient ? 'gemini' : 'mock';

    if (provider === 'mock') {
      // Mock mode
      if (action === 'all') {
        return res.json({ persona: mockPersona(input), journey: mockJourney(input), features: mockFeatures(input) });
      }
      if (action === 'persona') return res.json(mockPersona(input));
      if (action === 'journey') return res.json(mockJourney(input));
      if (action === 'features') return res.json(mockFeatures(input));
      if (action?.startsWith('refine-')) {
        const section = action.replace('refine-', '');
        // Simple pass-through mock refine
        return res.json(current);
      }
      return res.status(400).send('Unknown action');
    }

    // Real mode: OpenAI or Gemini
    const systemText = 'You are an experienced UX designer assisting early-stage ideation. Return JSON only. No markdown.';

    const runProvider = async (u) => {
      if (provider === 'openai') {
        return chatJSON([{ role: 'system', content: systemText }, { role: 'user', content: u }]);
      } else {
        // gemini combines system and user
        return geminiJSON(`${systemText}\n\n${u}`);
      }
    };

    const safeRun = async (u, fallback) => {
      try {
        return await runProvider(u);
      } catch (e) {
        console.warn('[provider-error] Falling back to mock:', e?.message || e);
        return fallback;
      }
    };

    if (action === 'persona') {
      const u = `Generate persona JSON with keys name, goals[], painPoints[], behaviors[] given: ${JSON.stringify(input)}`;
      const data = await safeRun(u, mockPersona(input));
      return res.json(data);
    }
    if (action === 'journey') {
      const u = `Generate journey JSON with steps[] having actions, painPoints, opportunities given: ${JSON.stringify(input)}`;
      const data = await safeRun(u, mockJourney(input));
      return res.json(data);
    }
    if (action === 'features') {
      const u = `Generate 5 feature ideas as JSON array [{name, description, rationale}] given: ${JSON.stringify(input)}`;
      const data = await safeRun(u, mockFeatures(input));
      return res.json(data);
    }
    if (action === 'all') {
      const persona = await safeRun(`Persona JSON: ${JSON.stringify(input)}`, mockPersona(input));
      const journey = await safeRun(`Journey JSON: ${JSON.stringify(input)}`, mockJourney(input));
      const features = await safeRun(`Feature ideas JSON array: ${JSON.stringify(input)}`, mockFeatures(input));
      return res.json({ persona, journey, features });
    }
    if (action?.startsWith('refine-')) {
      const section = action.replace('refine-', '');
      const u = `Refine ${section} JSON strictly keeping the same shape:\nCurrent: ${JSON.stringify(current)}\nContext: ${JSON.stringify(input)}`;
      const data = await safeRun(u, current);
      return res.json(data);
    }
    return res.status(400).send('Unknown action');
  } catch (err) {
    console.error(err);
    res.status(500).send(typeof err?.message === 'string' ? err.message : 'Server error');
  }
});

// Simple health route to verify server + provider
app.get('/api/health', (req, res) => {
  const provider = openaiClient ? 'openai' : geminiClient ? 'gemini' : 'mock';
  res.json({ ok: true, provider });
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  const provider = openaiClient ? 'openai' : geminiClient ? 'gemini' : 'mock';
  const providerDetail = provider === 'openai' ? openaiModel : provider === 'gemini' ? normalizeGeminiModel(geminiModelName) : 'mock-data';
  console.log(`[server] listening on http://localhost:${port} (provider: ${provider}, model: ${providerDetail})`);
});
