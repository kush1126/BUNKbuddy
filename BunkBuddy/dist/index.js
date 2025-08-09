// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users = /* @__PURE__ */ new Map();
  subjects = /* @__PURE__ */ new Map();
  groups = /* @__PURE__ */ new Map();
  groupMembers = /* @__PURE__ */ new Map();
  events = /* @__PURE__ */ new Map();
  notifications = /* @__PURE__ */ new Map();
  bunkPlans = /* @__PURE__ */ new Map();
  timetables = /* @__PURE__ */ new Map();
  constructor() {
    const demoUser = {
      id: "demo-user-1",
      username: "johndoe",
      email: "john@example.com",
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(demoUser.id, demoUser);
    const demoSubjects = [
      {
        id: "subject-1",
        userId: "demo-user-1",
        name: "Mathematics",
        totalLectures: 30,
        attendedLectures: 26,
        requiredPercentage: 75,
        color: "#10b981",
        createdAt: /* @__PURE__ */ new Date()
      },
      {
        id: "subject-2",
        userId: "demo-user-1",
        name: "Physics",
        totalLectures: 25,
        attendedLectures: 19,
        requiredPercentage: 75,
        color: "#f59e0b",
        createdAt: /* @__PURE__ */ new Date()
      },
      {
        id: "subject-3",
        userId: "demo-user-1",
        name: "Chemistry",
        totalLectures: 28,
        attendedLectures: 19,
        requiredPercentage: 75,
        color: "#ef4444",
        createdAt: /* @__PURE__ */ new Date()
      }
    ];
    demoSubjects.forEach((subject) => this.subjects.set(subject.id, subject));
  }
  // Users
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByEmail(email) {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = {
      ...insertUser,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      avatar: insertUser.avatar ?? null
    };
    this.users.set(id, user);
    return user;
  }
  // Subjects
  async getSubjects(userId) {
    return Array.from(this.subjects.values()).filter((subject) => subject.userId === userId);
  }
  async getSubject(id) {
    return this.subjects.get(id);
  }
  async createSubject(insertSubject) {
    const id = randomUUID();
    const subject = {
      ...insertSubject,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      color: insertSubject.color ?? null,
      totalLectures: insertSubject.totalLectures ?? null,
      attendedLectures: insertSubject.attendedLectures ?? null,
      requiredPercentage: insertSubject.requiredPercentage ?? null
    };
    this.subjects.set(id, subject);
    return subject;
  }
  async updateSubject(id, updates) {
    const subject = this.subjects.get(id);
    if (!subject) return void 0;
    const updatedSubject = { ...subject, ...updates };
    this.subjects.set(id, updatedSubject);
    return updatedSubject;
  }
  async deleteSubject(id) {
    return this.subjects.delete(id);
  }
  // Groups
  async getGroups(userId) {
    const userGroups = Array.from(this.groupMembers.values()).filter((member) => member.userId === userId).map((member) => this.groups.get(member.groupId)).filter(Boolean);
    return userGroups;
  }
  async getGroup(id) {
    return this.groups.get(id);
  }
  async getGroupByCode(code) {
    return Array.from(this.groups.values()).find((group) => group.code === code);
  }
  async createGroup(insertGroup) {
    const id = randomUUID();
    const group = {
      ...insertGroup,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      description: insertGroup.description ?? null
    };
    this.groups.set(id, group);
    await this.joinGroup(id, insertGroup.createdBy);
    return group;
  }
  async joinGroup(groupId, userId) {
    const id = randomUUID();
    const member = { id, groupId, userId, joinedAt: /* @__PURE__ */ new Date() };
    this.groupMembers.set(id, member);
    return member;
  }
  async getGroupMembers(groupId) {
    const members = Array.from(this.groupMembers.values()).filter((member) => member.groupId === groupId);
    return members.map((member) => ({
      ...member,
      user: this.users.get(member.userId)
    }));
  }
  async leaveGroup(groupId, userId) {
    const member = Array.from(this.groupMembers.entries()).find(([_, member2]) => member2.groupId === groupId && member2.userId === userId);
    if (member) {
      return this.groupMembers.delete(member[0]);
    }
    return false;
  }
  // Events
  async getEvents(userId) {
    return Array.from(this.events.values()).filter((event) => event.userId === userId);
  }
  async getUpcomingEvents(userId, limit = 10) {
    const now = /* @__PURE__ */ new Date();
    return Array.from(this.events.values()).filter((event) => event.userId === userId && event.date > now).sort((a, b) => a.date.getTime() - b.date.getTime()).slice(0, limit);
  }
  async createEvent(insertEvent) {
    const id = randomUUID();
    const event = {
      ...insertEvent,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      description: insertEvent.description ?? null,
      subjectId: insertEvent.subjectId ?? null,
      priority: insertEvent.priority ?? null,
      completed: insertEvent.completed ?? null
    };
    this.events.set(id, event);
    return event;
  }
  async updateEvent(id, updates) {
    const event = this.events.get(id);
    if (!event) return void 0;
    const updatedEvent = { ...event, ...updates };
    this.events.set(id, updatedEvent);
    return updatedEvent;
  }
  async deleteEvent(id) {
    return this.events.delete(id);
  }
  // Notifications
  async getNotifications(userId) {
    return Array.from(this.notifications.values()).filter((notification) => notification.userId === userId).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  async getUnreadNotifications(userId) {
    return Array.from(this.notifications.values()).filter((notification) => notification.userId === userId && !notification.read);
  }
  async createNotification(insertNotification) {
    const id = randomUUID();
    const notification = {
      ...insertNotification,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      read: insertNotification.read ?? null,
      relatedEntityId: insertNotification.relatedEntityId ?? null,
      relatedEntityType: insertNotification.relatedEntityType ?? null
    };
    this.notifications.set(id, notification);
    return notification;
  }
  async markNotificationRead(id) {
    const notification = this.notifications.get(id);
    if (!notification) return false;
    notification.read = true;
    this.notifications.set(id, notification);
    return true;
  }
  // Bunk Plans
  async getBunkPlans(userId) {
    return Array.from(this.bunkPlans.values()).filter((plan) => plan.userId === userId);
  }
  async getGroupBunkPlans(groupId) {
    return Array.from(this.bunkPlans.values()).filter((plan) => plan.groupId === groupId);
  }
  async createBunkPlan(insertPlan) {
    const id = randomUUID();
    const plan = {
      ...insertPlan,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      status: insertPlan.status ?? null,
      groupId: insertPlan.groupId ?? null,
      reason: insertPlan.reason ?? null
    };
    this.bunkPlans.set(id, plan);
    return plan;
  }
  async updateBunkPlan(id, updates) {
    const plan = this.bunkPlans.get(id);
    if (!plan) return void 0;
    const updatedPlan = { ...plan, ...updates };
    this.bunkPlans.set(id, updatedPlan);
    return updatedPlan;
  }
  // Timetables
  async getTimetables(userId) {
    return Array.from(this.timetables.values()).filter((timetable) => timetable.userId === userId);
  }
  async getActiveTimetable(userId) {
    return Array.from(this.timetables.values()).find((timetable) => timetable.userId === userId && timetable.isActive);
  }
  async createTimetable(insertTimetable) {
    const id = randomUUID();
    const timetable = {
      ...insertTimetable,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      isActive: insertTimetable.isActive ?? null
    };
    this.timetables.set(id, timetable);
    return timetable;
  }
  async updateTimetable(id, updates) {
    const timetable = this.timetables.get(id);
    if (!timetable) return void 0;
    const updatedTimetable = { ...timetable, ...updates };
    this.timetables.set(id, updatedTimetable);
    return updatedTimetable;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow()
});
var subjects = pgTable("subjects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  totalLectures: integer("total_lectures").default(0),
  attendedLectures: integer("attended_lectures").default(0),
  requiredPercentage: integer("required_percentage").default(75),
  color: text("color").default("#7341ff"),
  createdAt: timestamp("created_at").defaultNow()
});
var groups = pgTable("groups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  createdBy: varchar("created_by").references(() => users.id).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow()
});
var groupMembers = pgTable("group_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  groupId: varchar("group_id").references(() => groups.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  joinedAt: timestamp("joined_at").defaultNow()
});
var events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  type: text("type").notNull(),
  // exam, assignment, lab, etc.
  subjectId: varchar("subject_id").references(() => subjects.id),
  priority: text("priority").default("medium"),
  // low, medium, high, urgent
  completed: boolean("completed").default(false),
  createdAt: timestamp("created_at").defaultNow()
});
var notifications = pgTable("notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: text("type").notNull(),
  // warning, info, success, error
  read: boolean("read").default(false),
  relatedEntityId: varchar("related_entity_id"),
  relatedEntityType: text("related_entity_type"),
  // subject, event, group
  createdAt: timestamp("created_at").defaultNow()
});
var bunkPlans = pgTable("bunk_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  groupId: varchar("group_id").references(() => groups.id),
  subjectId: varchar("subject_id").references(() => subjects.id).notNull(),
  plannedDate: timestamp("planned_date").notNull(),
  reason: text("reason"),
  status: text("status").default("planned"),
  // planned, executed, cancelled
  createdAt: timestamp("created_at").defaultNow()
});
var timetables = pgTable("timetables", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  schedule: jsonb("schedule").notNull(),
  // JSON structure for weekly schedule
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
var insertSubjectSchema = createInsertSchema(subjects).omit({ id: true, createdAt: true });
var insertGroupSchema = createInsertSchema(groups).omit({ id: true, createdAt: true });
var insertGroupMemberSchema = createInsertSchema(groupMembers).omit({ id: true, joinedAt: true });
var insertEventSchema = createInsertSchema(events).omit({ id: true, createdAt: true });
var insertNotificationSchema = createInsertSchema(notifications).omit({ id: true, createdAt: true });
var insertBunkPlanSchema = createInsertSchema(bunkPlans).omit({ id: true, createdAt: true });
var insertTimetableSchema = createInsertSchema(timetables).omit({ id: true, createdAt: true });

// server/routes.ts
import { z } from "zod";
import multer from "multer";
var upload = multer({ storage: multer.memoryStorage() });
async function registerRoutes(app2) {
  const currentUserId = "demo-user-1";
  app2.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(currentUserId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  app2.get("/api/subjects", async (req, res) => {
    try {
      const subjects2 = await storage.getSubjects(currentUserId);
      res.json(subjects2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });
  app2.post("/api/subjects", async (req, res) => {
    try {
      const subject = insertSubjectSchema.parse({
        ...req.body,
        userId: currentUserId
      });
      const newSubject = await storage.createSubject(subject);
      res.status(201).json(newSubject);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid subject data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create subject" });
    }
  });
  app2.put("/api/subjects/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedSubject = await storage.updateSubject(id, updates);
      if (!updatedSubject) {
        return res.status(404).json({ message: "Subject not found" });
      }
      res.json(updatedSubject);
    } catch (error) {
      res.status(500).json({ message: "Failed to update subject" });
    }
  });
  app2.delete("/api/subjects/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteSubject(id);
      if (!deleted) {
        return res.status(404).json({ message: "Subject not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete subject" });
    }
  });
  app2.get("/api/groups", async (req, res) => {
    try {
      const groups2 = await storage.getGroups(currentUserId);
      res.json(groups2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch groups" });
    }
  });
  app2.post("/api/groups", async (req, res) => {
    try {
      const group = insertGroupSchema.parse({
        ...req.body,
        createdBy: currentUserId
      });
      const newGroup = await storage.createGroup(group);
      res.status(201).json(newGroup);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid group data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create group" });
    }
  });
  app2.post("/api/groups/join", async (req, res) => {
    try {
      const { code } = req.body;
      const group = await storage.getGroupByCode(code);
      if (!group) {
        return res.status(404).json({ message: "Group not found" });
      }
      const member = await storage.joinGroup(group.id, currentUserId);
      res.status(201).json(member);
    } catch (error) {
      res.status(500).json({ message: "Failed to join group" });
    }
  });
  app2.get("/api/groups/:id/members", async (req, res) => {
    try {
      const { id } = req.params;
      const members = await storage.getGroupMembers(id);
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch group members" });
    }
  });
  app2.get("/api/events", async (req, res) => {
    try {
      const events2 = await storage.getEvents(currentUserId);
      res.json(events2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch events" });
    }
  });
  app2.get("/api/events/upcoming", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit) || 10;
      const events2 = await storage.getUpcomingEvents(currentUserId, limit);
      res.json(events2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch upcoming events" });
    }
  });
  app2.post("/api/events", async (req, res) => {
    try {
      const event = insertEventSchema.parse({
        ...req.body,
        userId: currentUserId,
        date: new Date(req.body.date)
      });
      const newEvent = await storage.createEvent(event);
      res.status(201).json(newEvent);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid event data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create event" });
    }
  });
  app2.put("/api/events/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      if (updates.date) {
        updates.date = new Date(updates.date);
      }
      const updatedEvent = await storage.updateEvent(id, updates);
      if (!updatedEvent) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.json(updatedEvent);
    } catch (error) {
      res.status(500).json({ message: "Failed to update event" });
    }
  });
  app2.delete("/api/events/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteEvent(id);
      if (!deleted) {
        return res.status(404).json({ message: "Event not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete event" });
    }
  });
  app2.get("/api/notifications", async (req, res) => {
    try {
      const notifications2 = await storage.getNotifications(currentUserId);
      res.json(notifications2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });
  app2.get("/api/notifications/unread", async (req, res) => {
    try {
      const notifications2 = await storage.getUnreadNotifications(currentUserId);
      res.json(notifications2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch unread notifications" });
    }
  });
  app2.put("/api/notifications/:id/read", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.markNotificationRead(id);
      if (!success) {
        return res.status(404).json({ message: "Notification not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });
  app2.get("/api/bunk-plans", async (req, res) => {
    try {
      const plans = await storage.getBunkPlans(currentUserId);
      res.json(plans);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bunk plans" });
    }
  });
  app2.post("/api/bunk-plans", async (req, res) => {
    try {
      const plan = insertBunkPlanSchema.parse({
        ...req.body,
        userId: currentUserId,
        plannedDate: new Date(req.body.plannedDate)
      });
      const newPlan = await storage.createBunkPlan(plan);
      res.status(201).json(newPlan);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid bunk plan data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create bunk plan" });
    }
  });
  app2.get("/api/timetables", async (req, res) => {
    try {
      const timetables2 = await storage.getTimetables(currentUserId);
      res.json(timetables2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch timetables" });
    }
  });
  app2.get("/api/timetables/active", async (req, res) => {
    try {
      const timetable = await storage.getActiveTimetable(currentUserId);
      res.json(timetable);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch active timetable" });
    }
  });
  app2.post("/api/timetables", async (req, res) => {
    try {
      const timetable = insertTimetableSchema.parse({
        ...req.body,
        userId: currentUserId
      });
      const newTimetable = await storage.createTimetable(timetable);
      res.status(201).json(newTimetable);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid timetable data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create timetable" });
    }
  });
  app2.post("/api/timetables/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }
      const fileContent = req.file.buffer.toString();
      const lines = fileContent.split("\n").filter((line) => line.trim());
      const schedule = {};
      for (let i = 1; i < lines.length; i++) {
        const [day, time, subject] = lines[i].split(",");
        if (day && time && subject) {
          if (!schedule[day.trim()]) {
            schedule[day.trim()] = [];
          }
          schedule[day.trim()].push({
            time: time.trim(),
            subject: subject.trim()
          });
        }
      }
      const timetable = await storage.createTimetable({
        userId: currentUserId,
        name: req.file.originalname || "Uploaded Timetable",
        schedule,
        isActive: true
      });
      res.status(201).json(timetable);
    } catch (error) {
      res.status(500).json({ message: "Failed to upload timetable" });
    }
  });
  app2.get("/api/dashboard/stats", async (req, res) => {
    try {
      const subjects2 = await storage.getSubjects(currentUserId);
      const events2 = await storage.getUpcomingEvents(currentUserId, 5);
      const groups2 = await storage.getGroups(currentUserId);
      const totalLectures = subjects2.reduce((sum, subject) => sum + (subject.totalLectures || 0), 0);
      const totalAttended = subjects2.reduce((sum, subject) => sum + (subject.attendedLectures || 0), 0);
      const overallAttendance = totalLectures > 0 ? totalAttended / totalLectures * 100 : 0;
      const safeToBunk = subjects2.reduce((sum, subject) => {
        const totalLecs = subject.totalLectures || 0;
        const attendedLecs = subject.attendedLectures || 0;
        const requiredPerc = subject.requiredPercentage || 75;
        const required = Math.ceil(requiredPerc / 100 * totalLecs);
        return sum + Math.max(0, attendedLecs - required);
      }, 0);
      const stats = {
        overallAttendance: overallAttendance.toFixed(1),
        safeToBunk,
        upcomingEvents: events2.length,
        groupMembers: groups2.length * 8
        // Mock multiplier
      };
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "localhost"
  }, () => {
    log(`serving on port ${port}`);
  });
})();
