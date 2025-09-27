import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  decimal,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (mandatory for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (mandatory for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").notNull().default('agent'), // 'agent' or 'client'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Agent applications table
export const agentApplications = pgTable("agent_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone").notNull(),
  address: varchar("address"),
  city: varchar("city"),
  state: varchar("state"),
  zipCode: varchar("zip_code"),
  dateOfBirth: varchar("date_of_birth"),
  hasSecurityLicense: boolean("has_security_license").default(false),
  securityLicenseNumber: varchar("security_license_number"),
  hasFirearmsLicense: boolean("has_firearms_license").default(false),
  firearmsLicenseNumber: varchar("firearms_license_number"),
  militaryBackground: boolean("military_background").default(false),
  militaryBranch: varchar("military_branch"),
  lawEnforcementBackground: boolean("law_enforcement_background").default(false),
  lawEnforcementAgency: varchar("law_enforcement_agency"),
  yearsExperience: varchar("years_experience"),
  specializations: text("specializations"),
  availability: text("availability"),
  transportation: varchar("transportation"),
  emergencyContact: varchar("emergency_contact"),
  emergencyPhone: varchar("emergency_phone"),
  criminalHistory: boolean("criminal_history").default(false),
  criminalDetails: text("criminal_details"),
  references: text("references"),
  motivation: text("motivation"),
  agreeToBackground: boolean("agree_to_background").default(false),
  agreeToTerms: boolean("agree_to_terms").default(false),
  status: varchar("status").default('pending'), // 'pending', 'reviewing', 'approved', 'rejected'
  reviewNotes: text("review_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Agent profiles with security clearances
export const agentProfiles = pgTable("agent_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  agentId: varchar("agent_id").notNull().unique(), // SNT-AGENT-XXXX format
  homeBase: varchar("home_base"),
  clearanceLevel: integer("clearance_level").default(1),
  securityClearanceExpiry: timestamp("security_clearance_expiry"),
  firearmsLicense: varchar("firearms_license"),
  tacticalCertification: boolean("tactical_certification").default(false),
  phone: varchar("phone"),
  emergencyContact: varchar("emergency_contact"),
  successRate: decimal("success_rate", { precision: 5, scale: 2 }).default('0.00'),
  totalMissions: integer("total_missions").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Missions table
export const missions = pgTable("missions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  missionId: varchar("mission_id").notNull().unique(), // SNT-2024-XXX format
  title: varchar("title").notNull(),
  description: text("description"),
  clientId: varchar("client_id").references(() => users.id),
  assignedAgentId: varchar("assigned_agent_id").references(() => users.id),
  location: varchar("location"),
  priority: varchar("priority").default('medium'), // 'low', 'medium', 'high', 'emergency'
  status: varchar("status").default('pending'), // 'pending', 'active', 'completed', 'cancelled'
  estimatedDuration: integer("estimated_duration"), // in minutes
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
  coordinates: jsonb("coordinates"), // { lat, lng }
  instructions: text("instructions"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Mission tracking for live location updates
export const missionTracking = pgTable("mission_tracking", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  missionId: varchar("mission_id").notNull().references(() => missions.id, { onDelete: 'cascade' }),
  agentId: varchar("agent_id").notNull().references(() => users.id),
  coordinates: jsonb("coordinates").notNull(), // { lat, lng }
  timestamp: timestamp("timestamp").defaultNow(),
  status: varchar("status"), // 'en_route', 'on_site', 'completed'
});

// Secure messages
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  missionId: varchar("mission_id").references(() => missions.id, { onDelete: 'cascade' }),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  messageType: varchar("message_type").default('message'), // 'message', 'status_update', 'command'
  isEncrypted: boolean("is_encrypted").default(true),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Equipment tracking
export const equipment = pgTable("equipment", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => users.id),
  equipmentType: varchar("equipment_type").notNull(),
  equipmentId: varchar("equipment_id").notNull(),
  status: varchar("status").default('active'), // 'active', 'maintenance', 'retired'
  lastChecked: timestamp("last_checked"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  agentProfile: one(agentProfiles, {
    fields: [users.id],
    references: [agentProfiles.userId],
  }),
  assignedMissions: many(missions, { relationName: 'assignedAgent' }),
  clientMissions: many(missions, { relationName: 'client' }),
  sentMessages: many(messages),
  equipment: many(equipment),
}));

export const agentProfilesRelations = relations(agentProfiles, ({ one }) => ({
  user: one(users, {
    fields: [agentProfiles.userId],
    references: [users.id],
  }),
}));

export const missionsRelations = relations(missions, ({ one, many }) => ({
  client: one(users, {
    fields: [missions.clientId],
    references: [users.id],
    relationName: 'client',
  }),
  assignedAgent: one(users, {
    fields: [missions.assignedAgentId],
    references: [users.id],
    relationName: 'assignedAgent',
  }),
  tracking: many(missionTracking),
  messages: many(messages),
}));

export const missionTrackingRelations = relations(missionTracking, ({ one }) => ({
  mission: one(missions, {
    fields: [missionTracking.missionId],
    references: [missions.id],
  }),
  agent: one(users, {
    fields: [missionTracking.agentId],
    references: [users.id],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  mission: one(missions, {
    fields: [messages.missionId],
    references: [missions.id],
  }),
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
  }),
}));

export const equipmentRelations = relations(equipment, ({ one }) => ({
  agent: one(users, {
    fields: [equipment.agentId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAgentProfileSchema = createInsertSchema(agentProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMissionSchema = createInsertSchema(missions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  timestamp: true,
});

export const insertMissionTrackingSchema = createInsertSchema(missionTracking).omit({
  id: true,
  timestamp: true,
});

export const insertAgentApplicationSchema = createInsertSchema(agentApplications).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  status: true,
  reviewNotes: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type AgentProfile = typeof agentProfiles.$inferSelect;
export type InsertAgentProfile = z.infer<typeof insertAgentProfileSchema>;
export type Mission = typeof missions.$inferSelect;
export type InsertMission = z.infer<typeof insertMissionSchema>;
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type MissionTracking = typeof missionTracking.$inferSelect;
export type InsertMissionTracking = z.infer<typeof insertMissionTrackingSchema>;
export type Equipment = typeof equipment.$inferSelect;
export type AgentApplication = typeof agentApplications.$inferSelect;
export type InsertAgentApplication = z.infer<typeof insertAgentApplicationSchema>;
