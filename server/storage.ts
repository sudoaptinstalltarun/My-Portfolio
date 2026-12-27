import { engineeringProjects, projectPath } from "../client/src/data/projects.js";
import { skills, experience, education } from "../client/src/data/portfolio.js";
import {
  type Project,
  type Skill,
  type Experience,
  type Education,
  type ContactMessage,
  type InsertContactMessage,
} from "../shared/schema.js";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getSkills(): Promise<Skill[]>;
  getExperience(): Promise<Experience[]>;
  getEducation(): Promise<Education[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  seedData(): Promise<void>;
}

export class MemStorage implements IStorage {
  private contactMessages: Map<number, ContactMessage>;
  private currentId: number;

  constructor() {
    this.contactMessages = new Map();
    this.currentId = 1;
  }

  async getProjects(): Promise<Project[]> {
    return engineeringProjects.map((project, index) => ({
      id: index + 1,
      title: project.title,
      description: project.description,
      technologies: project.stack,
      category: project.category,
      link: projectPath(project),
      repository: project.repository,
    }));
  }

  async getSkills(): Promise<Skill[]> {
    return skills;
  }

  async getExperience(): Promise<Experience[]> {
    return experience;
  }

  async getEducation(): Promise<Education[]> {
    return education;
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const id = this.currentId++;
    const contactMessage: ContactMessage = {
      ...message,
      id,
      createdAt: new Date().toISOString(),
    };
    this.contactMessages.set(id, contactMessage);
    return contactMessage;
  }

  async seedData(): Promise<void> {
    // No-op for MemStorage
  }
}

export const storage = new MemStorage();
