// Vercel serverless endpoint. The Gemini key stays on the server.
export const config = { api: { bodyParser: { sizeLimit: "4mb" } } };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Gemini API key is not configured. Add GEMINI_API_KEY in Vercel Environment Variables." });
  }

  const { audioBase64, mimeType } = req.body || {};
  if (typeof audioBase64 !== "string" || !audioBase64 || audioBase64.length > 3800000) {
    return res.status(400).json({ error: "Audio is missing or too large. Use an audio file under 2.7 MB." });
  }

  const allowed = new Set(["audio/mpeg", "audio/mp3", "audio/wav", "audio/x-wav", "audio/mp4", "audio/m4a", "audio/ogg", "audio/webm", "audio/aac", "audio/flac"]);
  const safeMime = allowed.has(mimeType) ? mimeType : "audio/mpeg";

  try {
    const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-transcribe-1:generateContent", {
      method: "POST",
      headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ inlineData: { mimeType: safeMime, data: audioBase64 } }] }],
        generationConfig: { audioTranscriptionConfig: { wordTimestamp: true } }
      })
    });

    const payload = await upstream.json();
    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: payload?.error?.message || "Gemini transcription request failed." });
    }

    const parts = payload?.candidates?.[0]?.content?.parts || [];
    const words = [];
    let transcript = "";
    for (const part of parts) {
      if (part.text) transcript += part.text;
      if (part.audioTranscription?.words) words.push(...part.audioTranscription.words);
    }
    if (!words.length) {
      return res.status(422).json({ error: transcript ? "Gemini returned a transcript without word timings. Use manual timing instead." : "Gemini did not return a transcript. Try a clearer audio file." });
    }
    return res.status(200).json({ words, transcript });
  } catch (error) {
    return res.status(500).json({ error: error instanceof Error ? error.message : "Unexpected transcription error." });
  }
}
