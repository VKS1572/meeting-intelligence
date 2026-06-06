const axios = require("axios");
const { apiError } = require("../utils/apiResponse");

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

function formatTranscript(transcript) {
  return transcript.map((item) => `- [${item.timestamp}] ${item.speaker}: ${item.text}`).join("\n");
}

function extractJson(content) {
  const match = content.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("AI response did not contain JSON.");
  }
  return JSON.parse(match[0]);
}

async function analyzeMeetingTranscript(transcript) {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OpenAI API key is required for analysis.");
  }

  const prompt = `You are a meeting intelligence analyst. Use only the transcript below to generate grounded meeting insights. Do not invent attendees, action items, decisions, or follow-up suggestions. Every generated item must cite the transcript segments that directly support it. Return only valid JSON with properties: summary, decisions, actionItems, followUps. Each summary and decision entry should include a text field and citations. Each actionItem should include task, assignee, dueDate (if explicit), and citations. Use the timestamp and speaker exactly as shown in the transcript.

Transcript:
${formatTranscript(transcript)}

Output format example:
{
  "summary": [{"text": "...", "citations": [{"timestamp": "00:10", "speaker": "John", "text": "..."}]}],
  "decisions": [{"text": "...", "citations": [...] }],
  "actionItems": [{"task": "...", "assignee": "...", "dueDate": "2026-05-25T00:00:00.000Z", "citations": [...] }],
  "followUps": [{"text": "...", "citations": [...] }]
}`;

  const response = await axios.post(
    OPENAI_URL,
    {
      model: MODEL,
      messages: [
        {
          role: "system",
          content: "You are a fact-focused meeting intelligence assistant that grounds all output in the transcript.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      max_tokens: 1000,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  const raw = response?.data?.choices?.[0]?.message?.content;
  if (!raw) {
    throw new Error("OpenAI returned an empty response.");
  }

  const parsed = extractJson(raw);
  return {
    summary: parsed.summary || [],
    decisions: parsed.decisions || [],
    actionItems: parsed.actionItems || [],
    followUps: parsed.followUps || [],
  };
}

module.exports = { analyzeMeetingTranscript };
