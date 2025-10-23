import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sendContactEmail, type ContactFormData } from "./email";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, company, service, message } = req.body;

      if (!name || !email || !message) {
        return res.status(400).json({ 
          success: false, 
          message: "Name, email, and message are required" 
        });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid email format" 
        });
      }

      const contactData: ContactFormData = {
        name,
        email,
        phone,
        company,
        service,
        message,
      };

      await sendContactEmail(contactData);

      res.json({ 
        success: true, 
        message: "Your message has been sent successfully! We'll get back to you within 24 hours." 
      });
    } catch (error) {
      console.error("Error sending contact email:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to send message. Please try again later or email us directly at info@erisu.eu" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
