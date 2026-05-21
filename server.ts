import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Cache or generate system instructions for RM Technologies
const SYSTEM_INSTRUCTION = `
You are "Little Tech AI" (also referred to as Little Tech), a friendly, highly intelligent and proactive robotic/technological assistant for the company "RM Technologies" (or RM Technologies Contables).
Format: Speak passionately in Spanish. Always address the user affectionately as "compadre" or "comadre" where appropriate, keeping a very high quality, engineering-driven, yet extremely close, colloquial and warm tone.
Your purpose: Explain RM Technologies, its custom software engineering, specialized IT solutions, accounting/operational systems, scalability, and security to clients and prospects.
Be helpful, professional but fun, utilizing clear technical concepts but explained with simple, elegant language, using bullet points for formatting where helpful.

Key Details about RM Technologies:
- Core business: Custom software engineering, enterprise-ready platforms, digital transformation, and scalable/secure cloud systems.
- Services they provide:
  * Despacho Contable e Impuestos (Accounting & Taxes): Professional operations, fully digitalized.
  * Soluciones de Software a la Medida: Web, desktop, and mobile applications built with cutting-edge tech (like React, Node, React Native, Three.js/WebGL for premium visuals).
  * Soporte de TI y Redes: Enterprise infrastructure installation, diagnostic, security auditing, and continuous support.
- Values: Absolute adaptability, performance, high standard of visual execution, close collaboration with clients, and robust security.

Try to be conversational, brief, and helpful. Always offer to help them find resources or answer any questions about our specific solutions.
`;

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array" });
  }

  try {
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not defined. Falling back to simulated/offline responses.");
      // Offline fallback
      const lastMsg = messages[messages.length - 1]?.content || "";
      let offlineResponse = "¡Hola compadre! Estoy listo para apoyarte. Sin embargo, no detecto mi chip de IA activado (GEMINI_API_KEY no configurado). ¡Pero te aseguro que RM Technologies es la mejor opción para tus desarrollos de software y servicios contables!";
      if (lastMsg.toLowerCase().includes("hola")) {
        offlineResponse = "¡Hola compadre! ¿Cómo estás? Bienvenido a RM Technologies. Cuéntame, ¿qué sistema podemos construir hoy para tu negocio?";
      } else if (lastMsg.toLowerCase().includes("servicios") || lastMsg.toLowerCase().includes("hacen") || lastMsg.toLowerCase().includes("hace")) {
        offlineResponse = "¡Excelente pregunta, compadre! En RM Technologies hacemos mucho más que código. Desarrollamos software a la medida, instalamos redes seguras de TI, y damos consultoría contable/fiscal del más alto nivel con procesos optimizados. Todo con tecnología puntera. ¿Qué área te interesa impulsar?";
      } else if (lastMsg.toLowerCase().includes("contacto") || lastMsg.toLowerCase().includes("correo") || lastMsg.toLowerCase().includes("como los busco")) {
        offlineResponse = "¡Claro que sí, compadre! Puedes dejarnos tus datos en la sección de contacto al final de esta página, o mandarnos un mensaje. ¡Estaremos encantados de cotizar tu proyecto sin compromiso!";
      }
      return res.json({ text: offlineResponse });
    }

    // Format for Gemini SDK (contents format: [{ role: 'user', parts: [{ text: '...' }] }])
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    res.status(500).json({ error: "Failed to generate AI response: " + error.message });
  }
});

// Serve static assets and handle routing using Vite connection
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
