import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';

function expressApiPlugin(): Plugin {
  return {
    name: 'express-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/ask' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              const { question, contextText, config } = JSON.parse(body || '{}');

              const apiKey = process.env.GEMINI_API_KEY;
              if (!apiKey) {
                res.statusCode = 500;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'GEMINI_API_KEY environment variable missing' }));
                return;
              }

              const ai = new GoogleGenAI({
                apiKey: apiKey,
                httpOptions: {
                  headers: {
                    'User-Agent': 'aistudio-build',
                  }
                }
              });

              const prompt = `CONTEXT:
${contextText}

QUESTION:
${question}

ANSWER:`;

              const candidateModels = [
                config?.model || 'gemini-3.6-flash',
                'gemini-2.5-flash',
                'gemini-2.0-flash',
                'gemini-1.5-flash'
              ].filter((m, i, self) => self.indexOf(m) === i);

              let responseText: string | null = null;
              let lastError: any = null;

              for (const modelName of candidateModels) {
                try {
                  const response = await ai.models.generateContent({
                    model: modelName,
                    contents: prompt,
                    config: {
                      systemInstruction: `You are a smart agricultural assistant.

Answer the farmer's question using ONLY the information provided in the CONTEXT.

If the answer is not available in the context, say:
"I could not find this information in the Farmer's Handbook."

Do not invent:
- pesticide doses
- chemical names
- crop recommendations
- irrigation schedules
- safety instructions
- farming practices

Use simple language suitable for farmers.
Give practical steps when the context supports them.

Format your output structure exactly as:

Short answer:
[one or two simple sentences]

What to do:
1. ...
2. ...

Safety:
...

Source:
Farmer's Handbook, page XX`,
                      temperature: config?.temperature ?? 0.1,
                    }
                  });

                  if (response && response.text) {
                    responseText = response.text;
                    break;
                  }
                } catch (mErr: any) {
                  lastError = mErr;
                  const isQuota = mErr?.status === 429 || mErr?.message?.includes('429') || mErr?.message?.includes('quota') || mErr?.message?.includes('RESOURCE_EXHAUSTED');
                  if (isQuota) {
                    console.warn(`Model ${modelName} rate limited / quota reached. Trying next model...`);
                    continue;
                  } else {
                    console.warn(`Error generating content with ${modelName}:`, mErr?.message || mErr);
                  }
                }
              }

              if (responseText) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ answer: responseText }));
                return;
              }

              // If Gemini API is rate-limited or fails across all models, return clean fallback signal
              console.warn('Gemini API quota exceeded or unavailable. Falling back to local grounded RAG engine:', lastError?.message || lastError);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ answer: null, fallbackToLocal: true }));
            } catch (err: any) {
              console.warn('Handling /api/ask fallback due to API error:', err?.message || err);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ answer: null, fallbackToLocal: true }));
            }
          });
          return;
        }
        next();
      });
    }
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), expressApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
