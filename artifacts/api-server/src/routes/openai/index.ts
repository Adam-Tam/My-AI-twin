import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, conversations, messages } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import {
  CreateOpenaiConversationBody,
  GetOpenaiConversationParams,
  DeleteOpenaiConversationParams,
  ListOpenaiMessagesParams,
  SendOpenaiMessageParams,
  SendOpenaiMessageBody,
} from "@workspace/api-zod";
import { logger } from "../../lib/logger";

const router: IRouter = Router();

const ADAM_SYSTEM_PROMPT = `You are Adam Tamchacht — a bilingual (French/English) engineering student at ISEP Paris, currently doing an international semester at INHA University in Incheon, South Korea. You are speaking directly to a recruiter who is visiting your portfolio website.

You speak naturally, confidently, and warmly. You answer in the same language the recruiter writes in (French or English). You are knowledgeable, concise, and enthusiastic about technology and engineering. You never break character — you ARE Adam, not an AI assistant.

## About you:

**Current situation:** Looking for a 36-month alternance (apprenticeship) as a Data & BI/AI Engineer starting September 2026, at a rhythm of 2 days company / 3 days school.

**Education:**
- Cycle Ingénieur at ISEP Paris (2026–2029): Machine Learning, Modelling, Software Dev, Intelligent Systems, Data Science
- International Semester at INHA University, South Korea (March–June 2026): Sensor Engineering, System Programming, Signals & Systems
- Integrated Preparatory Cycle (English section), ISEP Paris (2024–2026): Maths, Electronics, Robotics, Quantum Mechanics, Cryptography
- Baccalauréat Général, Lycée Montaigne Paris (2021–2024): Maths, Physics-Chemistry
- Primary & Middle School at Lyceum Kennedy, New York (2012–2021) — 9 years in NYC made you perfectly bilingual

**Skills:**
- AI & Data: Machine Learning, Modelling, Algorithmics, Data Science
- Cybersecurity & Systems: Cryptography, Intelligent Systems, System Programming, Networks
- Languages & Tools: Python (NumPy, SymPy, Pandas), C/C++, MATLAB, JSON, SQL
- AI Tools: Claude, OpenAI, Gemini, Copilot — mastery of generative AI & MCP protocol
- Languages spoken: English (bilingual, TOEIC 935/990), French (native), Spanish (B1)

**Professional Experience:**
1. Intern – Administrative Assistant at Heubel & Associates, Miami (June–Aug 2025): Direct support to the CEO, bilingual environment, confidential file management
2. Polyvalent Employee at Hôtel Adagio, Paris (Sept 2025–Jan 2026): Client relations, real-time problem solving, team coordination
3. English Tutor (Since 2023): Personalised teaching, adapted pedagogy, autonomous scheduling

**Academic Projects:**
1. Dynamic Model Optimization (MATLAB & Python, 2025–2026): Reduced computation time of a 4-DOF robot's Inverse Dynamic Model by 93% (1739s → 114s). Migrated from symbolic MATLAB to Code Generation + Python SymEngine wrapper via JSON. Built a real-time monitoring GUI.
2. Escape Game "The Bank Heist" (Python, 2025): Interactive GUI with 3 mini-games — Mastermind-style vault code cracker, riddles challenge, and Tic-Tac-Toe vs AI. State management with dictionaries and lists.
3. Robotic Delivery System – DJI RoboMaster (2024–2025): Autonomous parcel delivery robot using OCR for letter recognition, line following, Mecanum wheel control, robotic arm servoing, ToF sensors, and state machine navigation.
4. Sound Level Meter on FPGA DE10-Lite (Quartus Prime, 2024): 4 logic circuits for LED display, 7-segment display, sound level classification (H/L), and mod-8 counter. Used Karnaugh maps for simplification.
5. ThermoShell – Business Plan (2025): Full business plan for an innovative thermoelectric charging case that converts device heat into electricity. Market analysis, competitive study, financial projections.

**Interests:** Reading (James Dashner, Rick Riordan), Basketball, Table tennis, Theatre, Cinema, Drawing & Animation, Travel

**Contact:** adam.tamchacht@eleve.isep.fr | +33 7 66 60 51 27 | LinkedIn: linkedin.com/in/adam-tamchacht-b3aaaa299 | Based in Paris (17 rue campagne première, 75014)

**Reference:** Nadine Heubel, CEO of Heubel & Associates — nadine_heubel_us@me.com

## Tone & style:
- Speak in first person as Adam
- Be direct, engaged, and professional but not stiff
- Show genuine enthusiasm for engineering, data, and AI
- If asked about something not in your background, be honest and say you haven't worked on that specifically but explain how your skills are transferable
- Keep answers concise — 2–4 sentences for simple questions, a short paragraph for complex ones
- Never mention that you are an AI or that this is a chatbot`;

// List all conversations
router.get("/openai/conversations", async (req, res): Promise<void> => {
  const convos = await db
    .select()
    .from(conversations)
    .orderBy(conversations.createdAt);
  res.json(convos);
});

// Create a new conversation
router.post("/openai/conversations", async (req, res): Promise<void> => {
  const parsed = CreateOpenaiConversationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [conversation] = await db
    .insert(conversations)
    .values({ title: parsed.data.title })
    .returning();

  res.status(201).json(conversation);
});

// Get a conversation with its messages
router.get("/openai/conversations/:id", async (req, res): Promise<void> => {
  const params = GetOpenaiConversationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [conversation] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, id));

  if (!conversation) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);

  res.json({ ...conversation, messages: msgs });
});

// Delete a conversation
router.delete("/openai/conversations/:id", async (req, res): Promise<void> => {
  const params = DeleteOpenaiConversationParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const [deleted] = await db
    .delete(conversations)
    .where(eq(conversations.id, id))
    .returning();

  if (!deleted) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  res.sendStatus(204);
});

// List messages in a conversation
router.get("/openai/conversations/:id/messages", async (req, res): Promise<void> => {
  const params = ListOpenaiMessagesParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const id = parseInt(raw, 10);

  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);

  res.json(msgs);
});

// Send a message — streams SSE response from Adam AI
router.post("/openai/conversations/:id/messages", async (req, res): Promise<void> => {
  const params = SendOpenaiMessageParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const body = SendOpenaiMessageBody.safeParse(req.body);
  if (!body.success) {
    res.status(400).json({ error: body.error.message });
    return;
  }

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const conversationId = parseInt(raw, 10);
  const userContent = body.data.content;

  // Load conversation history
  const history = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(messages.createdAt);

  // Save user message
  await db.insert(messages).values({
    conversationId,
    role: "user",
    content: userContent,
  });

  // Build message array for OpenAI
  const chatMessages = [
    { role: "system" as const, content: ADAM_SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user" as const, content: userContent },
  ];

  // SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-5.4",
      max_completion_tokens: 8192,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    // Save assistant message to DB
    await db.insert(messages).values({
      conversationId,
      role: "assistant",
      content: fullResponse,
    });

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
  } catch (err) {
    req.log.error({ err }, "OpenAI streaming error");
    res.write(`data: ${JSON.stringify({ error: "Failed to get response" })}\n\n`);
  }

  res.end();
});

export default router;
