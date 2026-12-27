import type { Express } from "express";
import { storage } from "./storage.js";
import { api } from "../shared/routes.js";
import { z } from "zod";

export function registerRoutes(app: Express) {
  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.skills.list.path, async (req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  app.get(api.experience.list.path, async (req, res) => {
    const experience = await storage.getExperience();
    res.json(experience);
  });

  app.get(api.education.list.path, async (req, res) => {
    const education = await storage.getEducation();
    res.json(education);
  });

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const { EMAIL_USER, EMAIL_PASS } = process.env;
      if (!EMAIL_USER || !EMAIL_PASS) {
        res.status(503).json({ message: "Please use the email link to send your message." });
        return;
      }
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 12000,
      });
      const result = await transporter.sendMail({
        from: EMAIL_USER,
        to: "tarunkotian10@gmail.com",
        replyTo: input.email,
        subject: `New portfolio message from ${input.name}`,
        text: `Name: ${input.name}\nEmail: ${input.email}\nMessage: ${input.message}`,
      });
      if (!result.accepted.length) {
        res.status(502).json({ message: "Mail service declined the message." });
        return;
      }
      res.status(201).json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid form data" });
      } else {
        console.error("Contact form submission failed");
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });
}
