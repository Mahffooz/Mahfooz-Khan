import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { db } from "./src/db/index.ts";
import { properties, users, inquiries } from "./src/db/schema.ts";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { eq, sql } from "drizzle-orm";
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  
  // Get all properties with filtering
  app.get("/api/properties", async (req, res) => {
    try {
      const { type, propertyType, minPrice, maxPrice, city } = req.query;
      let query = db.select().from(properties);
      
      const filters = [];
      if (type) filters.push(eq(properties.type, type as string));
      if (propertyType) filters.push(eq(properties.propertyType, propertyType as string));
      if (city) filters.push(eq(properties.city, city as string));
      if (minPrice) filters.push(sql`${properties.price} >= ${minPrice}`);
      if (maxPrice) filters.push(sql`${properties.price} <= ${maxPrice}`);
      
      const result = await query.where(filters.length > 0 ? sql`${sql.join(filters, sql` AND `)}` : undefined);
      res.json(result);
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      res.status(500).json({ error: "Failed to fetch properties" });
    }
  });

  // Get single property
  app.get("/api/properties/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const result = await db.select().from(properties).where(eq(properties.id, id));
      if (result.length === 0) return res.status(404).json({ error: "Property not found" });
      res.json(result[0]);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch property" });
    }
  });

  // Create inquiry
  app.post("/api/inquiries", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { propertyId, message } = req.body;
      const uid = req.user?.uid;
      const email = req.user?.email || "";
      const displayName = req.user?.name || email.split('@')[0];

      if (!uid) return res.status(401).json({ error: "Unauthorized" });

      // Ensure user exists in db
      let userList = await db.select().from(users).where(eq(users.uid, uid));
      let dbUser;
      if (userList.length === 0) {
        const newUser = await db.insert(users).values({
          uid,
          email,
          displayName,
          photoURL: req.user?.picture
        }).returning();
        dbUser = newUser[0];
      } else {
        dbUser = userList[0];
      }

      const newInquiry = await db.insert(inquiries).values({
        propertyId,
        userId: dbUser.id,
        message
      }).returning();

      res.status(201).json(newInquiry[0]);
    } catch (error) {
      console.error("Failed to submit inquiry:", error);
      res.status(500).json({ error: "Failed to submit inquiry" });
    }
  });

  // Gemini AI - Property Description Enhancer / Assistant
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, propertyContext } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key not configured" });
      }
      
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      
      const prompt = `You are a professional real estate assistant for 'Luxe Realty'. 
      Context about the property the user is viewing: ${JSON.stringify(propertyContext || 'None')}.
      User asks: ${message}
      Provide a helpful, professional, and concise response.`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      res.json({ text: response.text() });
    } catch (error) {
      res.status(500).json({ error: "AI assistant failed" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
