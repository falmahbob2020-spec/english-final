// Turns an uploaded lecture (PDF, photos or text) into quiz questions using Google's free Gemini API.
// The key lives only in the Vercel environment variable GEMINI_API_KEY; it never reaches the browser.
const MODELS = (process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : []).concat(['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.0-flash']);
const MIME = /^(application\/pdf|image\/(png|jpeg|webp|heic|heif)|text\/plain)$/;

const S = (type, extra) => Object.assign({ type }, extra || {});
const SCHEMA = S('OBJECT', {
  properties: {
    title: S('STRING'), sub: S('STRING'),
    sections: S('ARRAY', { items: S('OBJECT', {
      properties: {
        name: S('STRING'),
        learn: S('ARRAY', { items: S('STRING') }),
        questions: S('ARRAY', { items: S('OBJECT', {
          properties: { q: S('STRING'), o: S('ARRAY', { items: S('STRING') }), x: S('STRING') },
          required: ['q', 'o', 'x'] }) })
      },
      required: ['name', 'learn', 'questions'] }) })
  },
  required: ['title', 'sub', 'sections']
});

function prompt(more) {
  return `You are building a study quiz game from the attached lecture/file. The student must get full marks in the exam, so cover EVERY rule, definition, term, fact, number and example in the file.
${more ? `The game already has these questions, so write NEW ones only (no repeats), covering what they miss plus harder questions on important points:\n${more}\n` : ''}
Rules:
- Follow the file's own chapters/topics: 3–10 sections (reuse an existing section name when a new question belongs to it).
- 6–12 multiple-choice questions per section, about ${more ? '30–60' : '50–90'} questions in total.
- "o" has 4 options and the CORRECT answer is ALWAYS the first one. Wrong options must be believable but clearly wrong.
- Questions in the same language as the file. If there are English terms, add questions asking for their Arabic meaning.
- "x": one short sentence in Kuwaiti Arabic explaining why the answer is correct.
- "learn": 3–6 short points per section in Kuwaiti Arabic summarising what to memorise.
- "title": short subject name; "sub": one line in Kuwaiti Arabic saying what it covers.
- Check every answer against the file.`;
}

async function ask(model, key, parts) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: SCHEMA, temperature: 0.3, maxOutputTokens: 30000 }
    })
  });
  const j = await r.json().catch(() => ({}));
  return { status: r.status, j };
}

module.exports = async (req, res) => {
  const key = process.env.GEMINI_API_KEY;
  if (req.method === 'GET') return res.status(200).json({ ready: !!key });
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  if (!key) return res.status(503).json({ error: 'nokey' });
  let body;
  try { body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}; } catch (e) { return res.status(400).json({ error: 'bad' }); }
  const files = Array.isArray(body.files) ? body.files.slice(0, 12) : [];
  const parts = [];
  for (const f of files) if (f && MIME.test(f.mime) && typeof f.data === 'string') parts.push({ inlineData: { mimeType: f.mime, data: f.data } });
  if (typeof body.text === 'string' && body.text.trim()) parts.push({ text: 'Lecture content:\n"""' + body.text.slice(0, 400000) + '"""' });
  if (!parts.length) return res.status(400).json({ error: 'empty' });
  parts.push({ text: prompt(typeof body.more === 'string' ? body.more.slice(0, 20000) : '') });
  let last = { status: 500, j: {} };
  for (const m of MODELS) {
    try { last = await ask(m, key, parts); } catch (e) { last = { status: 502, j: {} }; continue; }
    if (last.status === 404) continue;            // model name not available: try the next one
    if (last.status === 429 || last.status === 503) continue; // busy: try a lighter model
    break;
  }
  if (last.status === 429) return res.status(429).json({ error: 'busy' });
  if (last.status !== 200) return res.status(502).json({ error: 'ai', detail: (last.j.error && last.j.error.message || '').slice(0, 200) });
  const c = last.j.candidates && last.j.candidates[0];
  const txt = c && c.content && (c.content.parts || []).map(p => p.text || '').join('');
  if (!txt) return res.status(502).json({ error: 'ai', detail: (c && c.finishReason) || 'empty' });
  let d; try { d = JSON.parse(txt); } catch (e) { return res.status(502).json({ error: 'cut' }); }
  return res.status(200).json(d);
};
module.exports.config = { maxDuration: 300 };
