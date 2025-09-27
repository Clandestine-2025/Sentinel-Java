import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Edit, 
  Phone, 
  Mail, 
  MapPin, 
  Award,
  Target,
  Clock,
  Radio,
  Wrench,
  CheckCircle
} from "lucide-react";
import type { User, AgentProfile, Equipment } from "@shared/schema";

export default function Profile() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth() as { user: User | null; isAuthenticated: boolean; isLoading: boolean };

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

  // Fetch agent profile
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['/api/profile'],
    enabled: isAuthenticated,
  }) as { data: AgentProfile | undefined; isLoading: boolean };

  // Fetch equipment
  const { data: equipment = [], isLoading: equipmentLoading } = useQuery({
    queryKey: ['/api/equipment'],
    enabled: isAuthenticated,
  }) as { data: Equipment[]; isLoading: boolean };

  if (isLoading || profileLoading || equipmentLoading) {
    return (
      <div className="min-h-screen bg-background tactical-grid flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-8 h-8 text-primary mx-auto mb-4 animate-pulse" />
          <p className="text-foreground font-mono">LOADING AGENT PROFILE...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background tactical-grid">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">AGENT PROFILE</h1>
            <p className="text-muted-foreground">Manage your security credentials and operational status</p>
          </div>
          <Button className="gradient-primary text-primary-foreground" data-testid="button-edit-profile">
            <Edit className="w-4 h-4 mr-2" />
            EDIT PROFILE
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="space-y-6">
            {/* Basic Info */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">AGENT INFORMATION</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4 ring-4 ring-primary">
                  <AvatarImage src={user?.profileImageUrl || ''} alt="Agent Profile" />
                  <AvatarFallback className="bg-primary/20 text-primary text-xl">
                    {user?.firstName?.[0] || 'A'}{user?.lastName?.[0] || 'G'}
                  </AvatarFallback>
                </Avatar>
                
                <h3 className="text-lg font-semibold text-foreground" data-testid="text-agent-name">
                  {user?.firstName} {user?.lastName}
                </h3>
                <p className="text-muted-foreground font-mono mb-4" data-testid="text-agent-id">
                  {profile?.agentId || 'SNT-AGENT-XXXX'}
                </p>

                <div className="space-y-3 text-left">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-foreground font-mono text-sm" data-testid="text-agent-email">
                      {user?.email}
                    </span>
                  </div>
                  
                  {profile?.phone && (
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground font-mono text-sm" data-testid="text-agent-phone">
                        {profile.phone}
                      </span>
                    </div>
                  )}
                  
                  {profile?.homeBase && (
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span className="text-foreground text-sm" data-testid="text-agent-base">
                        {profile.homeBase}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Performance Stats */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">PERFORMANCE METRICS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Success Rate</span>
                  <span className="text-success font-mono" data-testid="text-success-rate">
                    {profile?.successRate || '0.00'}%
                  </span>
                </div>
                <Progress value={parseFloat(profile?.successRate || '0')} className="h-2" />

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total Missions</span>
                  <span className="text-primary font-mono" data-testid="text-total-missions">
                    {profile?.totalMissions || 0}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Clearance Level</span>
                  <Badge className="bg-warning/20 text-warning border-warning" data-testid="badge-clearance-level">
                    LEVEL-{profile?.clearanceLevel || 1}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Credentials & Clearances */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">CLEARANCES & LICENSES</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-accent rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground font-semibold">Security Clearance</span>
                    <Badge className="bg-warning/20 text-warning border-warning">
                      LEVEL-{profile?.clearanceLevel || 1}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Expires: {profile?.securityClearanceExpiry 
                      ? new Date(profile.securityClearanceExpiry).toLocaleDateString()
                      : 'N/A'
                    }
                  </p>
                </div>

                <div className="bg-accent rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground font-semibold">Firearms License</span>
                    <Badge className={profile?.firearmsLicense ? 'bg-success/20 text-success border-success' : 'bg-muted/20 text-muted-foreground border-muted'}>
                      {profile?.firearmsLicense ? 'ACTIVE' : 'PENDING'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    License: {profile?.firearmsLicense || 'Not assigned'}
                  </p>
                </div>

                <div className="bg-accent rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground font-semibold">Tactical Operations</span>
                    <Badge className={profile?.tacticalCertification ? 'bg-primary/20 text-primary border-primary' : 'bg-muted/20 text-muted-foreground border-muted'}>
                      {profile?.tacticalCertification ? 'CERTIFIED' : 'PENDING'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Status: {profile?.tacticalCertification ? 'Current' : 'Training required'}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Training Progress */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">TRAINING STATUS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Combat Training</span>
                    <span className="text-success font-mono">98%</span>
                  </div>
                  <Progress value={98} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Surveillance Ops</span>
                    <span className="text-primary font-mono">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-muted-foreground">Digital Forensics</span>
                    <span className="text-warning font-mono">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Equipment & Achievements */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">EQUIPMENT STATUS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {equipment.length > 0 ? (
                  equipment.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {item.equipmentType === 'communication' && <Radio className="w-4 h-4 text-primary" />}
                        {item.equipmentType === 'tactical' && <Shield className="w-4 h-4 text-primary" />}
                        {item.equipmentType === 'gps' && <Target className="w-4 h-4 text-primary" />}
                        {!['communication', 'tactical', 'gps'].includes(item.equipmentType || '') && <Wrench className="w-4 h-4 text-primary" />}
                        <span className="text-sm text-muted-foreground">{item.equipmentType}</span>
                      </div>
                      <Badge className={item.status === 'active' ? 'bg-success/20 text-success' : 'bg-muted/20 text-muted-foreground'}>
                        {item.status?.toUpperCase() || 'UNKNOWN'}
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <Wrench className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm">No equipment assigned</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Achievements */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">ACHIEVEMENTS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-warning" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">100 Missions Completed</p>
                    <p className="text-xs text-muted-foreground">Milestone achievement</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Zero Incidents This Month</p>
                    <p className="text-xs text-muted-foreground">Safety record</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Top Performer Award</p>
                    <p className="text-xs text-muted-foreground">Q4 2024</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            {profile?.emergencyContact && (
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">EMERGENCY CONTACT</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground font-mono" data-testid="text-emergency-contact">
                    {profile.emergencyContact}
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
