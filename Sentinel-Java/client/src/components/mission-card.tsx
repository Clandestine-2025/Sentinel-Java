import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock } from "lucide-react";

import type { Mission } from "@shared/schema";

interface MissionCardProps {
  mission: Mission;
}

export default function MissionCard({ mission }: MissionCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'border-warning bg-warning/20 text-warning';
      case 'medium':
        return 'border-primary bg-primary/20 text-primary';
      case 'low':
        return 'border-success bg-success/20 text-success';
      case 'emergency':
        return 'border-destructive bg-destructive/20 text-destructive';
      default:
        return 'border-muted bg-muted/20 text-muted-foreground';
    }
  };

  const acceptMission = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('PATCH', `/api/missions/${mission.id}`, {
        status: 'active',
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/missions'] });
      toast({
        title: "Mission Accepted",
        description: `Mission ${mission.missionId} has been accepted and is now active.`,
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
        title: "Mission Accept Failed",
        description: "Failed to accept mission. Please try again.",
        variant: "destructive",
      });
    },
  });

  const declineMission = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('PATCH', `/api/missions/${mission.id}`, {
        status: 'declined',
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/missions'] });
      toast({
        title: "Mission Declined",
        description: `Mission ${mission.missionId} has been declined.`,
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
        title: "Mission Decline Failed",
        description: "Failed to decline mission. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <Card className={`bg-accent border-l-4 ${getPriorityColor(mission.priority || 'medium').split(' ').slice(0, 1).join(' ')}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="font-semibold text-foreground" data-testid={`text-mission-title-${mission.id}`}>
              {mission.title}
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span data-testid={`text-mission-location-${mission.id}`}>{mission.location}</span>
            </div>
          </div>
          <Badge className={getPriorityColor(mission.priority || 'medium')}>
            {mission.priority?.toUpperCase() || 'MEDIUM'}
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3" data-testid={`text-mission-description-${mission.id}`}>
          {mission.description || 'Security service request'}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-muted-foreground font-mono">
            <Clock className="w-3 h-3" />
            <span data-testid={`text-mission-duration-${mission.id}`}>
              {mission.estimatedDuration ? `${mission.estimatedDuration}m duration` : 'Duration TBD'}
            </span>
          </div>
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="outline"
              className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => declineMission.mutate()}
              disabled={declineMission.isPending || acceptMission.isPending}
              data-testid={`button-decline-${mission.id}`}
            >
              {declineMission.isPending ? 'DECLINING...' : 'DECLINE'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-success border-success hover:bg-success hover:text-success-foreground"
              onClick={() => acceptMission.mutate()}
              disabled={acceptMission.isPending || declineMission.isPending}
              data-testid={`button-accept-${mission.id}`}
            >
              {acceptMission.isPending ? 'ACCEPTING...' : 'ACCEPT'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
