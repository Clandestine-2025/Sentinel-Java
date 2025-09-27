import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertMissionSchema, insertMessageSchema, insertMissionTrackingSchema, insertAgentApplicationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      // Get agent profile if user is an agent
      let agentProfile = null;
      if (user.role === 'agent') {
        agentProfile = await storage.getAgentProfile(userId);
      }
      
      res.json({ ...user, agentProfile });
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Mission routes
  app.get("/api/missions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      let missions;
      if (user.role === 'agent') {
        // Get missions available for assignment or assigned to this agent
        const availableMissions = await storage.getMissions('pending');
        const assignedMissions = await storage.getMissionsForAgent(userId);
        missions = [...availableMissions, ...assignedMissions];
      } else {
        // Client - get their missions
        missions = await storage.getMissionsForClient(userId);
      }
      
      res.json(missions);
    } catch (error) {
      console.error("Error fetching missions:", error);
      res.status(500).json({ message: "Failed to fetch missions" });
    }
  });

  app.get("/api/missions/:id", isAuthenticated, async (req: any, res) => {
    try {
      const mission = await storage.getMissionById(req.params.id);
      if (!mission) {
        return res.status(404).json({ message: "Mission not found" });
      }
      res.json(mission);
    } catch (error) {
      console.error("Error fetching mission:", error);
      res.status(500).json({ message: "Failed to fetch mission" });
    }
  });

  app.post("/api/missions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const missionData = insertMissionSchema.parse({
        ...req.body,
        clientId: userId,
        missionId: `SNT-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      });
      
      const mission = await storage.createMission(missionData);
      
      // Broadcast new mission to connected agents via WebSocket
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'new_mission',
            data: mission
          }));
        }
      });
      
      res.status(201).json(mission);
    } catch (error) {
      console.error("Error creating mission:", error);
      res.status(500).json({ message: "Failed to create mission" });
    }
  });

  app.patch("/api/missions/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const mission = await storage.updateMission(req.params.id, {
        ...req.body,
        assignedAgentId: req.body.status === 'accepted' ? userId : req.body.assignedAgentId,
      });
      
      // Broadcast mission update via WebSocket
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'mission_update',
            data: mission
          }));
        }
      });
      
      res.json(mission);
    } catch (error) {
      console.error("Error updating mission:", error);
      res.status(500).json({ message: "Failed to update mission" });
    }
  });

  // Message routes
  app.get("/api/missions/:id/messages", isAuthenticated, async (req, res) => {
    try {
      const messages = await storage.getMessagesForMission(req.params.id);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  app.post("/api/missions/:id/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const messageData = insertMessageSchema.parse({
        ...req.body,
        missionId: req.params.id,
        senderId: userId,
      });
      
      const message = await storage.createMessage(messageData);
      
      // Broadcast message via WebSocket
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'new_message',
            data: message
          }));
        }
      });
      
      res.status(201).json(message);
    } catch (error) {
      console.error("Error creating message:", error);
      res.status(500).json({ message: "Failed to create message" });
    }
  });

  // Location tracking routes
  app.post("/api/missions/:id/tracking", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const trackingData = insertMissionTrackingSchema.parse({
        ...req.body,
        missionId: req.params.id,
        agentId: userId,
      });
      
      const tracking = await storage.addMissionTracking(trackingData);
      
      // Broadcast location update via WebSocket
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'location_update',
            data: tracking
          }));
        }
      });
      
      res.status(201).json(tracking);
    } catch (error) {
      console.error("Error adding tracking:", error);
      res.status(500).json({ message: "Failed to add tracking" });
    }
  });

  app.get("/api/missions/:id/tracking", isAuthenticated, async (req, res) => {
    try {
      const tracking = await storage.getMissionTracking(req.params.id);
      res.json(tracking);
    } catch (error) {
      console.error("Error fetching tracking:", error);
      res.status(500).json({ message: "Failed to fetch tracking" });
    }
  });

  // Agent profile routes
  app.get("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const profile = await storage.getAgentProfile(userId);
      if (!profile) {
        return res.status(404).json({ message: "Agent profile not found" });
      }
      res.json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.post("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const profileData = {
        ...req.body,
        userId,
        agentId: `SNT-AGENT-${String(Date.now()).slice(-4)}`,
      };
      
      const profile = await storage.createAgentProfile(profileData);
      res.status(201).json(profile);
    } catch (error) {
      console.error("Error creating profile:", error);
      res.status(500).json({ message: "Failed to create profile" });
    }
  });

  app.patch("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const profile = await storage.updateAgentProfile(userId, req.body);
      res.json(profile);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Equipment routes
  app.get("/api/equipment", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user?.claims?.sub;
      const equipment = await storage.getAgentEquipment(userId);
      res.json(equipment);
    } catch (error) {
      console.error("Error fetching equipment:", error);
      res.status(500).json({ message: "Failed to fetch equipment" });
    }
  });

  // Agent application route
  app.post("/api/agent-applications", async (req, res) => {
    try {
      const result = insertAgentApplicationSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          message: "Invalid application data",
          errors: result.error.errors 
        });
      }

      const application = await storage.createAgentApplication(result.data);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating agent application:", error);
      res.status(500).json({ message: "Failed to submit application" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server setup
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        console.log('WebSocket message received:', data);
        
        // Echo message to all connected clients for real-time updates
        wss.clients.forEach((client) => {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
          }
        });
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });
  });

  return httpServer;
}
