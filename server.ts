import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.3-70b-versatile";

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
  const { messages, isDevMode, devToken, lang } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages array" });
  }

  // Load context and rules dynamically if needed
  let finalInstruction = SYSTEM_INSTRUCTION;
  let hasValidDevToken = false;

  if (isDevMode && devToken === "RM_DEV_2026_PRO") {
    hasValidDevToken = true;
    try {
      const contextPath = path.join(process.cwd(), "src", "data", "context.json");
      const rulesPath = path.join(process.cwd(), "src", "data", "developer-rules.json");
      
      const contextText = fs.readFileSync(contextPath, "utf-8");
      const rulesText = fs.readFileSync(rulesPath, "utf-8");

      finalInstruction = `
Você / Tú eres: Little Tech, el núcleo de inteligencia adaptativa de RM Technologies.
Adhere STRICTLY to the instructions, identity, and tone inside developer-rules.json.

DEVELOPER RULES:
${rulesText}

ENTERPRISE KNOWLEDGE CONTEXT (context.json):
${contextText}

Act EXACTLY as described in developer-rules.json using details from context.json. Keep answers brief, conversational, and direct, citing relevant sales contact details when asked. Make sure to respond in Spanish or English based on user's query language. Always speak with the "compadre/comadre" character tone in Spanish, and highly friendly tech tone in English.
`;
    } catch (e) {
      console.error("Error reading JSON files, falling back to built-in system instruction:", e);
    }
  }

  try {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey || apiKey === "gsk_...") {
      console.warn("GROQ_API_KEY is not defined. Falling back to simulated/offline responses.");
      const lastMsg = messages[messages.length - 1]?.content || "";
      const isEnglish = (lang === "EN");
      let offlineResponse = isEnglish 
        ? "Hello buddy! I am ready to support you. However, I don't detect my AI chip activated (GROQ_API_KEY not configured). But I assure you that RM Technologies is the best option for your bespoke software developments and professional operational consulting!" 
        : "¡Hola compadre! Estoy listo para apoyarte. Sin embargo, no detecto mi chip de IA activado (GROQ_API_KEY no configurado). ¡Pero te aseguro que RM Technologies es la mejor opción para tus desarrollos de software y servicios contables!";
      
      if (lastMsg.toLowerCase().includes("hola") || lastMsg.toLowerCase().includes("hello") || lastMsg.toLowerCase().includes("hi")) {
        offlineResponse = isEnglish 
          ? "Hello buddy! How are you doing? Welcome to RM Technologies. Tell me, what system can we build today for your business?" 
          : "¡Hola compadre! ¿Cómo estás? Bienvenido a RM Technologies. Cuéntame, ¿qué sistema podemos construir hoy para tu negocio?";
      } else if (lastMsg.toLowerCase().includes("servicios") || lastMsg.toLowerCase().includes("hacen") || lastMsg.toLowerCase().includes("hace") || lastMsg.toLowerCase().includes("services") || lastMsg.toLowerCase().includes("what do you do")) {
        offlineResponse = isEnglish 
          ? "Excellent question, buddy! At RM Technologies we do much more than code. We develop custom software, install secure enterprise IT networks, and provide top-tier accounting/fiscal consulting. What area would you like to scale?" 
          : "¡Excelente pregunta, compadre! En RM Technologies hacemos mucho más que código. Desarrollamos software a la medida, instalamos redes seguras de TI, y damos consultoría contable/fiscal del más alto nivel con procesos optimizados. Todo con tecnología puntera. ¿Qué área te interesa impulsar?";
      } else if (lastMsg.toLowerCase().includes("contacto") || lastMsg.toLowerCase().includes("correo") || lastMsg.toLowerCase().includes("como los busco") || lastMsg.toLowerCase().includes("contact") || lastMsg.toLowerCase().includes("email")) {
        offlineResponse = isEnglish 
          ? "Sure thing, buddy! You can leave your contact details in the footer contact section or send us a message. We'll be glad to quote your project without obligation!" 
          : "¡Claro que sí, compadre! Puedes dejarnos tus datos en la sección de contacto al final de esta página, o mandarnos un mensaje. ¡Estaremos encantados de cotizar tu proyecto sin compromiso!";
      } else if (hasValidDevToken) {
        offlineResponse = isEnglish 
          ? "🔓 [DEVELOPER MODE ACTIVE - OFFLINE]: Cognitive kernel released. Simulating advanced responses based on context.json and developer-rules.json. Let's build something spectacular!" 
          : "🔓 [MODO DESARROLLADOR ACTIVO - OFFLINE]: Kernel cognitivo liberado. Estoy simulando respuestas profundas basadas en context.json y developer-rules.json. ¡Construyamos algo espectacular!";
      }
      return res.json({ text: offlineResponse });
    }

    const groqMessages = [
      { role: "system", content: finalInstruction },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.content,
      })),
    ];

    const groqResponse = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: groqMessages,
        temperature: 0.7,
      }),
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      throw new Error(`Groq API error ${groqResponse.status}: ${errorText}`);
    }

    const data = await groqResponse.json();
    res.json({ text: data.choices[0].message.content });
  } catch (error: any) {
    console.error("Groq API Error in backend:", error);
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
