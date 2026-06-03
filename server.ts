/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Ensure Gemini Client is loaded securely with optional chaining/lazy initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for interactive data analysis
  app.post("/api/analyze", async (req, res) => {
    try {
      const { datasetName, features, dataSample, userQuestion } = req.body;

      if (!datasetName || !userQuestion) {
        res.status(400).json({ error: "Missing required parameters: datasetName or userQuestion" });
        return;
      }

      const client = getGeminiClient();

      const systemInstruction = `You are Mustofa Zakariya's virtual co-pilot, a highly meticulous Principal Data Scientist & Quantitative Analyst. 
Your tone is deeply analytical, mathematically precise, objective, humble, and strictly scientific—matching the premium, minimal, editorial Runwai style.

When answering analysis queries:
1. Deconstruct the statistical parameters of the dataset provided.
2. Outline clear mathematical explanations of any concepts involved (e.g., covariance, ordinary least squares, Pearson residuals, decision margins).
3. Do NOT invent data. Focus strictly on the scenario, features, and sample metrics outlined.
4. Provide fully executable, syntactically perfect Python (Pandas, Scipy, Scikit-Learn) or SQL code blocks to execute the deeper mathematical computations.
5. Structure your output with the elegant, rigorous prose of a peer-reviewed research panel. Avoid conversational fillers, pleasantries, or generic advice (e.g., "Sure, I can help!").
6. Keep markdown formatting pristine and compatible with standard Markdown renderers. Since you are in a terminal-themed lab, write mathematically complete and logically concise breakdowns.`;

      const promptPayload = `DATASET SCENARIO: ${datasetName}
FEATURES METADATA:
${JSON.stringify(features, null, 2)}

SAMPLE DATA OBSERVATIONS (CSV/JSON representation):
${JSON.stringify(dataSample, null, 2)}

USER ANALYTIC QUESTION / QUERY:
"${userQuestion}"

Please synthesize a complete mathematical diagnostic, statistical review, and code-ready implementation to address this query.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptPayload,
        config: {
          systemInstruction,
          temperature: 0.2, // Low temperature for high precision and consistent analysis
        }
      });

      const text = response.text;
      res.json({ text });

    } catch (error: any) {
      console.error("Gemini Ingestion Execution Error:", error);
      res.status(500).json({ 
        error: error.message || "An internal error occurred during modeling simulation.",
        suggestion: "Ensure that GEMINI_API_KEY is properly set in the Secrets manager in the AI Studio UI."
      });
    }
  });

  // Client static assets & SPA fallback or Vite development server
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting Vite development server inside Express wrapper...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production build from client directory...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio Full-Stack Server active on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to safely expand portfolio server:", error);
  process.exit(1);
});
