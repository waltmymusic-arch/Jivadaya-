import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { findExpertWisdom } from './src/data/expertWisdom';

const app = express();
const PORT = 3000;

app.use(express.json());

// API route: Wisdom AI Assistant
app.post('/api/wisdom', async (req, res) => {
  const { query, context } = req.body;

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Query string parameter is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `You are the JIVADAYA Sacred Book & Vedic Wisdom Assistant, an enlightened, scholar-grade, and compassionate scholar on Srila Prabhupada's translations and authentic Vedic scriptures including Bhagavad-gita As It Is, Srimad-Bhagavatam, Caitanya Caritamrta, Sri Isopanisad, Nectar of Devotion, Science of Self-Realization, Perfection of Yoga, Raja Vidya, and Jiva Daya literature.

Instructions for your response:
1. Provide a comprehensive, accurate, deeply insightful, and practical answer grounded in authentic Srila Prabhupada book purports and Vedic philosophy.
2. Directly quote or cite relevant verses (e.g. Bhagavad-gita 2.47, 2.20, 18.66, Srimad-Bhagavatam 1.2.6, Sri Isopanisad Mantra 1) whenever applicable.
3. Clearly explain key Sanskrit terms (Atman, Karma, Dharma, Ahimsa, Bhakti-yoga, Sanatana-dharma, Maya, Prasadam, Japa).
4. Provide actionable, compassionate real-world guidance for daily life challenges (managing stress, finding purpose, overcoming fear, developing kindness, duty without attachment).
5. Recommend relevant books from the JIVADAYA catalog (Bhagavad Gita As It Is, Srimad Bhagavatam, The Science of Self-Realization, Jiva Daya: Compassion to All Beings, Art of Sacred Sound) for further reading.
6. Format your response cleanly with clear paragraphs, verse citations, and bullet points where helpful.`;

      const userPrompt = `User Question: "${query}"\nContext / Location: "${context || 'General Inquiry'}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
        },
      });

      const text = response.text || 'May eternal peace and transcendental clarity illuminate your soul.';
      return res.json({ answer: text, source: 'gemini-ai' });
    } catch (err: unknown) {
      console.error('Gemini API Error, falling back to Expert Scholar Database:', err);
    }
  }

  // Scholar-Grade Knowledge Base Engine Fallback
  const matchedTopic = findExpertWisdom(query);

  if (matchedTopic) {
    const formattedAnswer = `${matchedTopic.title}\n\n${matchedTopic.answer}\n\n📖 Recommended Reading: ${matchedTopic.bookRecommendation}`;
    return res.json({ answer: formattedAnswer, source: 'vedic-expert-database' });
  }

  // Dynamic Synthesis Response for Any Other Inquiries
  const defaultAnswer = `Regarding your inquiry on "${query}":

According to the classical teachings of Srila Prabhupada and authentic Vedic scriptures (Bhagavad-gita As It Is & Srimad-Bhagavatam):

1. The Soul's Eternal Nature (Atman):
We are not these temporary physical bodies subject to birth, disease, old age, and death, but eternal conscious spiritual sparks (Atman). Reconnecting with our divine source brings unshakeable inner peace.

2. Action Without Anxiety (Nishkama Karma - BG 2.47):
Perform your daily duties with 100% devotion and dedication, while releasing anxious attachment over the fruits of your work. Duty rendered as a selfless offering frees the heart from stress and fear.

3. Universal Compassion (Jiva Daya & Ahimsa):
As taught in Sri Isopanisad Mantra 1, everything in creation belongs to the Supreme Lord. Extending non-violence, kindness, and mercy to all living beings (humans, animals, and nature) invokes divine harmony in society.

4. Sacred Sound Vibration (Chanting Hare Krishna):
Chanting the Hare Krishna Maha-Mantra (Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare / Hare Rama, Hare Rama, Rama Rama, Hare Hare) is the most potent method in this age to cleanse the mind and awaken pure spiritual joy.

📖 Recommended Books for Deep Exploration:
• Bhagavad-gita As It Is (Chapter 2 & Chapter 18)
• The Science of Self-Realization
• Jiva Daya: Compassion to All Living Beings`;

  return res.json({ answer: defaultAnswer, source: 'vedic-expert-synthesis' });
});

// Serve static audio files
app.use('/audio', express.static(path.join(process.cwd(), 'public/audio')));

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[JIVADAYA Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
