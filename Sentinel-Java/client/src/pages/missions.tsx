import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import MissionCard from "@/components/mission-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Clock, CheckCircle, XCircle } from "lucide-react";
import type { Mission } from "@shared/schema";

export default function Missions() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Fetch missions
  const { data: missions = [], isLoading: missionsLoading } = useQuery({
    queryKey: ['/api/missions'],
    enabled: isAuthenticated,
  });

  if (isLoading || missionsLoading) {
    return (
      <div className="min-h-screen bg-background tactical-grid flex items-center justify-center">
        <div className="text-center">
          <Activity className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-foreground font-mono">LOADING MISSION DATA...</p>
        </div>
      </div>
    );
  }

  const activeMissions = (missions as Mission[]).filter((m) => m.status === 'active');
  const pendingMissions = (missions as Mission[]).filter((m) => m.status === 'pending');
  const completedMissions = (missions as Mission[]).filter((m) => m.status === 'completed');
  const cancelledMissions = (missions as Mission[]).filter((m) => m.status === 'cancelled' || m.status === 'declined');

  return (
    <div className="min-h-screen bg-background tactical-grid">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">SECURITY SERVICES</h1>
          <p className="text-muted-foreground">Manage and track all security service requests</p>
        </div>

        {/* Mission Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Services</p>
                  <p className="text-2xl font-bold text-success" data-testid="stat-active-missions">
                    {activeMissions.length}
                  </p>
                </div>
                <Activity className="w-8 h-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Pending Requests</p>
                  <p className="text-2xl font-bold text-warning" data-testid="stat-pending-missions">
                    {pendingMissions.length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Completed</p>
                  <p className="text-2xl font-bold text-primary" data-testid="stat-completed-missions">
                    {completedMissions.length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Cancelled</p>
                  <p className="text-2xl font-bold text-muted-foreground" data-testid="stat-cancelled-missions">
                    {cancelledMissions.length}
                  </p>
                </div>
                <XCircle className="w-8 h-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mission Tabs */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">MISSION OVERVIEW</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="pending" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-accent">
                <TabsTrigger value="pending" className="data-[state=active]:bg-warning data-[state=active]:text-warning-foreground">
                  Pending {pendingMissions.length > 0 && (
                    <Badge className="ml-2 bg-warning/20 text-warning border-warning text-xs">
                      {pendingMissions.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="active" className="data-[state=active]:bg-success data-[state=active]:text-success-foreground">
                  Active {activeMissions.length > 0 && (
                    <Badge className="ml-2 bg-success/20 text-success border-success text-xs">
                      {activeMissions.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="completed" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Completed
                </TabsTrigger>
                <TabsTrigger value="cancelled" className="data-[state=active]:bg-muted data-[state=active]:text-muted-foreground">
                  Cancelled
                </TabsTrigger>
              </TabsList>

              <TabsContent value="pending" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {pendingMissions.map((mission: any) => (
                    <MissionCard key={mission.id} mission={mission} />
                  ))}
                  {pendingMissions.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No pending mission requests</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="active" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {activeMissions.map((mission: any) => (
                    <div key={mission.id} className="bg-accent rounded-lg p-6 border-l-4 border-success">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground" data-testid={`text-active-mission-title-${mission.id}`}>
                            {mission.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">{mission.location}</p>
                        </div>
                        <Badge className="bg-success/20 text-success border-success">ACTIVE</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{mission.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground font-mono">
                          Mission ID: {mission.missionId}
                        </span>
                        <Button size="sm" variant="outline" className="text-primary border-primary">
                          VIEW DETAILS
                        </Button>
                      </div>
                    </div>
                  ))}
                  {activeMissions.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <Activity className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No active missions</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="completed" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {completedMissions.map((mission: any) => (
                    <div key={mission.id} className="bg-accent rounded-lg p-6 border-l-4 border-primary">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{mission.title}</h3>
                          <p className="text-sm text-muted-foreground">{mission.location}</p>
                        </div>
                        <Badge className="bg-primary/20 text-primary border-primary">COMPLETED</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{mission.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground font-mono">
                          Completed: {mission.endTime ? new Date(mission.endTime).toLocaleDateString() : 'N/A'}
                        </span>
                        <Button size="sm" variant="outline" className="text-primary border-primary">
                          VIEW REPORT
                        </Button>
                      </div>
                    </div>
                  ))}
                  {completedMissions.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No completed missions</p>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="cancelled" className="mt-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {cancelledMissions.map((mission: any) => (
                    <div key={mission.id} className="bg-accent rounded-lg p-6 border-l-4 border-muted">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-foreground">{mission.title}</h3>
                          <p className="text-sm text-muted-foreground">{mission.location}</p>
                        </div>
                        <Badge className="bg-muted/20 text-muted-foreground border-muted">
                          {mission.status.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{mission.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground font-mono">
                          Mission ID: {mission.missionId}
                        </span>
                      </div>
                    </div>
                  ))}
                  {cancelledMissions.length === 0 && (
                    <div className="col-span-full text-center py-12">
                      <XCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No cancelled missions</p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
