import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, MapPin, Clock, Star, Users, Car } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background tactical-grid">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-8 gradient-primary rounded-full flex items-center justify-center">
              <Shield className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-6xl font-bold text-foreground mb-4 tracking-tight">
              SENTINEL
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Professional Security & Bodyguard Services On-Demand
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              Request certified security professionals to your location in minutes. Whether you need personal protection, 
              event security, or emergency response - our vetted agents are ready to serve.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-4 gradient-primary text-primary-foreground font-semibold"
                onClick={() => window.location.href = '/request-security'}
                data-testid="button-request-security"
              >
                <MapPin className="w-5 h-5 mr-2" />
                REQUEST SECURITY NOW
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => window.location.href = '/become-agent'}
                data-testid="button-become-agent"
              >
                <Shield className="w-5 h-5 mr-2" />
                BECOME AN AGENT
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Professional security services at your fingertips. Request, track, and communicate with certified security professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">1. SET YOUR LOCATION</h3>
              <p className="text-muted-foreground text-sm">
                Share your location and specify your security requirements. Choose from personal protection, event security, or emergency response.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">2. GET MATCHED</h3>
              <p className="text-muted-foreground text-sm">
                Our system matches you with certified security professionals in your area based on availability and expertise.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <Car className="w-6 h-6 text-warning" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">3. TRACK ARRIVAL</h3>
              <p className="text-muted-foreground text-sm">
                Monitor your security professional's arrival in real-time with live GPS tracking and secure communication.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">VETTED PROFESSIONALS</h3>
              <p className="text-muted-foreground text-sm">
                All agents undergo rigorous background checks and certification processes.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">RAPID RESPONSE</h3>
              <p className="text-muted-foreground text-sm">
                Average response time of 15 minutes for emergency situations.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-warning" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">LIVE TRACKING</h3>
              <p className="text-muted-foreground text-sm">
                Real-time GPS tracking for complete transparency and peace of mind.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">24/7 AVAILABLE</h3>
              <p className="text-muted-foreground text-sm">
                Round-the-clock security services for any situation, day or night.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Trust Section */}
      <div className="bg-accent/50 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">TRUSTED BY THOUSANDS</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-muted-foreground">Security Missions</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-success">500+</p>
                <p className="text-muted-foreground">Certified Agents</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-warning">98%</p>
                <p className="text-muted-foreground">Success Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-destructive">15min</p>
                <p className="text-muted-foreground">Avg Response</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
