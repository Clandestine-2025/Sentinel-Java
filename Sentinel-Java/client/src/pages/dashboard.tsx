import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/navigation";
import MissionCard from "@/components/mission-card";
import SecureChat from "@/components/secure-chat";
import AgentStatus from "@/components/agent-status";
import { AlertTriangle, MapPin, Clock, Shield, Activity, Plus, User, Star } from "lucide-react";
import type { Mission } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();
  const queryClient = useQueryClient();
  const { isConnected, lastMessage } = useWebSocket("/ws");
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestForm, setRequestForm] = useState({
    title: '',
    description: '',
    location: '',
    priority: 'medium',
    estimatedDuration: ''
  });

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

  // Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Geolocation error:', error);
        },
        { enableHighAccuracy: true }
      );
    }
  }, []);

  // Handle WebSocket messages
  useEffect(() => {
    if (lastMessage) {
      switch (lastMessage.type) {
        case 'new_mission':
          queryClient.invalidateQueries({ queryKey: ['/api/missions'] });
          toast({
            title: "New Mission Available",
            description: `Mission ${lastMessage.data.missionId} has been assigned.`,
            variant: "default",
          });
          break;
        case 'mission_update':
          queryClient.invalidateQueries({ queryKey: ['/api/missions'] });
          break;
        case 'new_message':
          queryClient.invalidateQueries({ queryKey: ['/api/missions', lastMessage.data.missionId, 'messages'] });
          break;
        case 'location_update':
          queryClient.invalidateQueries({ queryKey: ['/api/missions', lastMessage.data.missionId, 'tracking'] });
          break;
      }
    }
  }, [lastMessage, queryClient, toast]);

  // Fetch missions
  const { data: missions = [], isLoading: missionsLoading } = useQuery({
    queryKey: ['/api/missions'],
    enabled: isAuthenticated,
  });

  // Request security mutation
  const requestSecurityMutation = useMutation({
    mutationFn: async (requestData: any) => {
      const response = await apiRequest('POST', '/api/missions', {
        ...requestData,
        estimatedDuration: requestData.estimatedDuration ? parseInt(requestData.estimatedDuration) : null,
        coordinates: currentLocation,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/missions'] });
      setShowRequestForm(false);
      setRequestForm({
        title: '',
        description: '',
        location: '',
        priority: 'medium',
        estimatedDuration: ''
      });
      toast({
        title: "Security Request Sent",
        description: "Your security request has been sent to nearby agents.",
        variant: "default",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Request Failed",
        description: "Failed to send security request. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Emergency alert mutation
  const emergencyMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/emergency', {
        location: currentLocation,
        timestamp: new Date().toISOString(),
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Emergency Alert Sent",
        description: "Command has been notified of your emergency status.",
        variant: "destructive",
      });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Emergency Alert Failed",
        description: "Failed to send emergency alert. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background tactical-grid flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-full animate-pulse flex items-center justify-center">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <p className="text-foreground font-mono">INITIALIZING SECURE CONNECTION...</p>
        </div>
      </div>
    );
  }

  const activeMissions = (missions as Mission[]).filter((m) => m.status === 'active');
  const pendingMissions = (missions as Mission[]).filter((m) => m.status === 'pending');
  const currentMission = activeMissions[0];

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestForm.title || !requestForm.location) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    requestSecurityMutation.mutate(requestForm);
  };

  const isClient = user?.role === 'client';
  const isAgent = user?.role === 'agent';

  return (
    <div className="min-h-screen bg-background tactical-grid">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {isClient ? 'REQUEST SECURITY' : isAgent ? 'AVAILABLE REQUESTS' : 'WELCOME TO SENTINEL'}
            </h1>
            <p className="text-muted-foreground">
              {isClient ? 'Get professional security services on-demand' : 
               isAgent ? 'View and accept security requests in your area' : 
               'Professional security services platform'}
            </p>
          </div>
          {isClient && (
            <Button
              onClick={() => setShowRequestForm(true)}
              className="gradient-primary text-primary-foreground"
              data-testid="button-request-security"
            >
              <Plus className="w-4 h-4 mr-2" />
              REQUEST SECURITY
            </Button>
          )}
        </div>

        {/* Connection Status */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full animate-pulse ${isConnected ? 'bg-success' : 'bg-destructive'}`}></div>
              <span className={`text-sm font-mono ${isConnected ? 'text-success' : 'text-destructive'}`}>
                {isConnected ? 'SECURE CONNECTION ACTIVE' : 'CONNECTION LOST'}
              </span>
            </div>
          </div>
          <div className="text-sm text-muted-foreground font-mono" data-time="operational">
            {new Date().toLocaleTimeString('en-US', { hour12: false, timeZone: 'UTC' })} UTC
          </div>
        </div>

        {/* Security Request Form Modal */}
        {showRequestForm && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="bg-card border-border max-w-2xl w-full">
              <CardHeader>
                <CardTitle className="text-foreground">REQUEST SECURITY SERVICE</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRequestSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Service Type *</label>
                    <Input
                      value={requestForm.title}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="e.g., Personal Bodyguard, Event Security, Emergency Response"
                      className="bg-input border-border"
                      data-testid="input-service-type"
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Location *</label>
                    <Input
                      value={requestForm.location}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Enter your address or location"
                      className="bg-input border-border"
                      data-testid="input-location"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Priority Level</label>
                    <Select 
                      value={requestForm.priority} 
                      onValueChange={(value) => setRequestForm(prev => ({ ...prev, priority: value }))}
                    >
                      <SelectTrigger className="bg-input border-border">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low Priority</SelectItem>
                        <SelectItem value="medium">Medium Priority</SelectItem>
                        <SelectItem value="high">High Priority</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Estimated Duration (minutes)</label>
                    <Input
                      type="number"
                      value={requestForm.estimatedDuration}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, estimatedDuration: e.target.value }))}
                      placeholder="e.g., 120"
                      className="bg-input border-border"
                      data-testid="input-duration"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">Additional Details</label>
                    <Textarea
                      value={requestForm.description}
                      onChange={(e) => setRequestForm(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Describe your security requirements, any special instructions, etc."
                      className="bg-input border-border"
                      rows={3}
                      data-testid="textarea-description"
                    />
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowRequestForm(false)}
                      className="flex-1"
                      data-testid="button-cancel-request"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 gradient-primary text-primary-foreground"
                      disabled={requestSecurityMutation.isPending}
                      data-testid="button-submit-request"
                    >
                      {requestSecurityMutation.isPending ? 'SENDING...' : 'SEND REQUEST'}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Active Service Status */}
        {currentMission && (
          <Card className="mb-8 bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="text-foreground">
                  {isClient ? 'ACTIVE SECURITY SERVICE' : 'CURRENT ASSIGNMENT'}
                </span>
                <Badge className="bg-success/20 text-success border-success">ACTIVE</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Service ID</p>
                      <p className="font-mono text-foreground" data-testid="text-mission-id">{currentMission.missionId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-foreground" data-testid="text-mission-location">{currentMission.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-primary font-mono" data-testid="text-mission-duration">
                        {currentMission.estimatedDuration ? `${currentMission.estimatedDuration}m` : 'Ongoing'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Service Type</p>
                      <p className="text-foreground">{currentMission.title}</p>
                    </div>
                  </div>
                  
                  {/* Map placeholder */}
                  <div className="bg-muted rounded-lg p-4 h-64 flex items-center justify-center relative">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                      <p className="text-foreground font-semibold">
                        {isClient ? 'Agent Location Tracking' : 'Live Location Sharing'}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        GPS: {currentLocation ? `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}` : 'Acquiring...'}
                      </p>
                      {isClient && (
                        <Badge className="mt-2 bg-primary/20 text-primary border-primary">
                          Agent en route • ETA: 8 mins
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {isAgent && <AgentStatus />}
                  <SecureChat missionId={currentMission.id} />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Service Requests / Available Jobs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-foreground">
                {isClient ? 'YOUR REQUESTS' : 'AVAILABLE REQUESTS'}
                {pendingMissions.length > 0 && (
                  <Badge className="bg-primary/20 text-primary font-mono">
                    {pendingMissions.length} {isClient ? 'PENDING' : 'NEW'}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {pendingMissions.map((mission) => (
                  <MissionCard key={mission.id} mission={mission} />
                ))}
                {pendingMissions.length === 0 && (
                  <div className="text-center py-8">
                    <Activity className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">
                      {isClient ? 'No pending requests' : 'No available requests'}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics / Service Stats */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">
                {isClient ? 'SERVICE HISTORY' : 'PERFORMANCE METRICS'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">
                      {isClient ? 'Services Completed' : 'Success Rate'}
                    </span>
                    <span className="text-success font-mono" data-testid="text-success-rate">
                      {isClient ? '12 Services' : '97.8%'}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: '97.8%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Average Response Time</span>
                    <span className="text-primary font-mono" data-testid="text-response-time">8.5min</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">
                      {isClient ? 'Average Rating' : 'Agent Rating'}
                    </span>
                    <span className="text-warning font-mono flex items-center" data-testid="text-rating">
                      <Star className="w-4 h-4 mr-1" />
                      4.9/5
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: '98%' }}></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Panel */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">EMERGENCY PROTOCOL</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-accent rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-success font-mono text-sm">ALL SYSTEMS NOMINAL</span>
                </div>
                <p className="text-muted-foreground text-xs">
                  Emergency protocols are active and monitored.
                </p>
              </div>

              <Button
                className="w-full py-3 bg-destructive text-destructive-foreground font-semibold hover:bg-destructive/90 transition-all status-emergency"
                onClick={() => emergencyMutation.mutate()}
                disabled={emergencyMutation.isPending}
                data-testid="button-emergency-alert"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                {emergencyMutation.isPending ? 'SENDING...' : 'EMERGENCY ALERT'}
              </Button>

              <div className="text-center text-xs text-muted-foreground font-mono">
                All emergency activations are logged and monitored by Command.
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
