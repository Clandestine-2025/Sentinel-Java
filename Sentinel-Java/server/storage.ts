import {
  users,
  agentProfiles,
  missions,
  messages,
  missionTracking,
  equipment,
  agentApplications,
  type User,
  type UpsertUser,
  type AgentProfile,
  type InsertAgentProfile,
  type Mission,
  type InsertMission,
  type Message,
  type InsertMessage,
  type MissionTracking,
  type InsertMissionTracking,
  type Equipment,
  type AgentApplication,
  type InsertAgentApplication,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Agent profile operations
  getAgentProfile(userId: string): Promise<AgentProfile | undefined>;
  createAgentProfile(profile: InsertAgentProfile): Promise<AgentProfile>;
  updateAgentProfile(userId: string, profile: Partial<InsertAgentProfile>): Promise<AgentProfile>;

  // Mission operations
  getMissions(status?: string): Promise<Mission[]>;
  getMissionById(id: string): Promise<Mission | undefined>;
  createMission(mission: InsertMission): Promise<Mission>;
  updateMission(id: string, mission: Partial<InsertMission>): Promise<Mission>;
  getMissionsForAgent(agentId: string): Promise<Mission[]>;
  getMissionsForClient(clientId: string): Promise<Mission[]>;

  // Message operations
  getMessagesForMission(missionId: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;

  // Tracking operations
  addMissionTracking(tracking: InsertMissionTracking): Promise<MissionTracking>;
  getMissionTracking(missionId: string): Promise<MissionTracking[]>;

  // Equipment operations
  getAgentEquipment(agentId: string): Promise<Equipment[]>;

  // Agent application operations
  createAgentApplication(application: InsertAgentApplication): Promise<AgentApplication>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Agent profile operations
  async getAgentProfile(userId: string): Promise<AgentProfile | undefined> {
    const [profile] = await db
      .select()
      .from(agentProfiles)
      .where(eq(agentProfiles.userId, userId));
    return profile;
  }

  async createAgentProfile(profile: InsertAgentProfile): Promise<AgentProfile> {
    const [newProfile] = await db
      .insert(agentProfiles)
      .values(profile)
      .returning();
    return newProfile;
  }

  async updateAgentProfile(userId: string, profile: Partial<InsertAgentProfile>): Promise<AgentProfile> {
    const [updatedProfile] = await db
      .update(agentProfiles)
      .set({ ...profile, updatedAt: new Date() })
      .where(eq(agentProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }

  // Mission operations
  async getMissions(status?: string): Promise<Mission[]> {
    const query = db.select().from(missions);
    if (status) {
      return await query.where(eq(missions.status, status)).orderBy(desc(missions.createdAt));
    }
    return await query.orderBy(desc(missions.createdAt));
  }

  async getMissionById(id: string): Promise<Mission | undefined> {
    const [mission] = await db.select().from(missions).where(eq(missions.id, id));
    return mission;
  }

  async createMission(mission: InsertMission): Promise<Mission> {
    const [newMission] = await db
      .insert(missions)
      .values(mission)
      .returning();
    return newMission;
  }

  async updateMission(id: string, mission: Partial<InsertMission>): Promise<Mission> {
    const [updatedMission] = await db
      .update(missions)
      .set({ ...mission, updatedAt: new Date() })
      .where(eq(missions.id, id))
      .returning();
    return updatedMission;
  }

  async getMissionsForAgent(agentId: string): Promise<Mission[]> {
    return await db
      .select()
      .from(missions)
      .where(eq(missions.assignedAgentId, agentId))
      .orderBy(desc(missions.createdAt));
  }

  async getMissionsForClient(clientId: string): Promise<Mission[]> {
    return await db
      .select()
      .from(missions)
      .where(eq(missions.clientId, clientId))
      .orderBy(desc(missions.createdAt));
  }

  // Message operations
  async getMessagesForMission(missionId: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.missionId, missionId))
      .orderBy(messages.timestamp);
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db
      .insert(messages)
      .values(message)
      .returning();
    return newMessage;
  }

  // Tracking operations
  async addMissionTracking(tracking: InsertMissionTracking): Promise<MissionTracking> {
    const [newTracking] = await db
      .insert(missionTracking)
      .values(tracking)
      .returning();
    return newTracking;
  }

  async getMissionTracking(missionId: string): Promise<MissionTracking[]> {
    return await db
      .select()
      .from(missionTracking)
      .where(eq(missionTracking.missionId, missionId))
      .orderBy(desc(missionTracking.timestamp));
  }

  // Equipment operations
  async getAgentEquipment(agentId: string): Promise<Equipment[]> {
    return await db
      .select()
      .from(equipment)
      .where(eq(equipment.agentId, agentId));
  }

  // Agent application operations
  async createAgentApplication(application: InsertAgentApplication): Promise<AgentApplication> {
    const [newApplication] = await db
      .insert(agentApplications)
      .values(application)
      .returning();
    return newApplication;
  }
}

export const storage = new DatabaseStorage();
