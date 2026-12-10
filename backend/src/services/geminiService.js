const { GoogleGenAI } = require('@google/genai');

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function getNvidiaApiKey() {
  const key = process.env.NVIDIA_API_KEY;
  if (!key || key === 'your_nvidia_api_key_here') {
    return null;
  }
  return key;
}

async function callAiText(prompt, { maxTokens = 1800, temperature = 0.25 } = {}) {
  const gemini = getGeminiClient();
  if (gemini) {
    const response = await gemini.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text?.trim() || '';
  }

  const nvidiaKey = getNvidiaApiKey();
  if (nvidiaKey) {
    const res = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${nvidiaKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'minimaxai/minimax-m3.1-flash',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: maxTokens,
        temperature,
      }),
      signal: AbortSignal.timeout(25000),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`AI provider error (${res.status}): ${errText.slice(0, 200)}`);
    }

    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || '';
  }

  const err = new Error('No AI API key configured (set GEMINI_API_KEY or NVIDIA_API_KEY in .env).');
  err.status = 503;
  throw err;
}

async function generateSubtopicNotes({ subjectName, topicName, subtopicName }) {
  const prompt = `You are an expert GATE CSE instructor. Create concise, technically accurate, high-yield revision notes for:
Subject: ${subjectName}
Topic: ${topicName}
Subtopic: ${subtopicName}

Return ONLY valid JSON matching this exact structure (no markdown fences, no extra commentary):
{
  "title": "${subtopicName}",
  "overview": "2-3 sentence crisp summary of the core idea.",
  "definitions": [{"term": "...", "definition": "..."}],
  "formulasAndRules": ["..."],
  "properties": ["..."],
  "examples": [{"title": "...", "content": "..."}],
  "gatePatterns": ["Common GATE question pattern..."],
  "keyTakeaways": ["Important thing to remember..."],
  "concepts": [
    {
      "id": "concept-1",
      "title": "Core concept question or heading",
      "shortExplanation": "1-2 sentence concise explanation.",
      "deepExplanation": {
        "reasoning": "Detailed reasoning...",
        "stepByStepExamples": ["Step-by-step worked example..."],
        "derivations": "Key derivation or proof intuition...",
        "edgeCases": ["Important edge case in GATE..."],
        "relatedConcepts": ["Related topic..."]
      }
    }
  ]
}`;

  const text = await callAiText(prompt, { maxTokens: 2000, temperature: 0.2 });
  if (!text) return null;

  // Extract JSON object cleanly even if wrapped in markdown fences
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  const jsonStr =
    firstBrace !== -1 && lastBrace !== -1 ? cleaned.slice(firstBrace, lastBrace + 1) : cleaned;

  return JSON.parse(jsonStr);
}

async function explainMoreWithAI({ subtopicName, conceptTitle, studentQuestion, contextSummary }) {
  const prompt = `You are a calm, crystal-clear GATE CSE tutor.
Subtopic: ${subtopicName}
${conceptTitle ? `Concept: ${conceptTitle}` : ''}
${contextSummary ? `Context: ${contextSummary}` : ''}

Student asks: "${studentQuestion || 'Please explain this concept in more depth with an intuition and a GATE-style tip.'}"

Provide a concise, structured explanation in plain text/markdown (max 250 words) covering:
1. Core intuition
2. Concrete small example
3. Common GATE pitfall to avoid`;

  const text = await callAiText(prompt, { maxTokens: 700, temperature: 0.3 });
  return text || 'Unable to generate explanation at this time.';
}

module.exports = { generateSubtopicNotes, explainMoreWithAI };
