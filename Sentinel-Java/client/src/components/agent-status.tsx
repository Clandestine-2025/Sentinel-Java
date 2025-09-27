import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, Radio, Wrench } from "lucide-react";

export default function AgentStatus() {
  const statusItems = [
    {
      label: "Operational Status",
      value: "ACTIVE",
      status: "success" as const,
    },
    {
      label: "Location Tracking",
      value: "LIVE",
      status: "success" as const,
      hasIndicator: true,
    },
    {
      label: "Communication",
      value: "SECURED",
      status: "primary" as const,
    },
    {
      label: "Equipment Status",
      value: "NOMINAL",
      status: "success" as const,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-success/20 text-success border-success';
      case 'primary':
        return 'bg-primary/20 text-primary border-primary';
      case 'warning':
        return 'bg-warning/20 text-warning border-warning';
      case 'destructive':
        return 'bg-destructive/20 text-destructive border-destructive';
      default:
        return 'bg-muted/20 text-muted-foreground border-muted';
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-foreground text-base">AGENT STATUS</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status Items */}
        <div className="space-y-3">
          {statusItems.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">{item.label}</span>
              <div className="flex items-center space-x-2">
                {item.hasIndicator && (
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                )}
                <Badge className={`${getStatusColor(item.status)} text-xs font-mono`}>
                  {item.value}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Equipment Quick Status */}
        <div className="border-t border-border pt-4">
          <h4 className="text-sm font-semibold text-foreground mb-3">EQUIPMENT</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Radio className="w-3 h-3 text-primary" />
                <span className="text-sm text-muted-foreground">Comm Device</span>
              </div>
              <Badge className="bg-success/20 text-success text-xs">ACTIVE</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Shield className="w-3 h-3 text-primary" />
                <span className="text-sm text-muted-foreground">Tactical Vest</span>
              </div>
              <Badge className="bg-success/20 text-success text-xs">ISSUED</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Wrench className="w-3 h-3 text-primary" />
                <span className="text-sm text-muted-foreground">GPS Tracker</span>
              </div>
              <Badge className="bg-primary/20 text-primary text-xs">SYNCED</Badge>
            </div>
          </div>
        </div>

        {/* Emergency Actions */}
        <div className="border-t border-border pt-4">
          <Button
            className="w-full py-2 bg-destructive text-destructive-foreground font-semibold hover:bg-destructive/90 transition-all status-emergency"
            data-testid="button-emergency-status"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            EMERGENCY ALERT
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
