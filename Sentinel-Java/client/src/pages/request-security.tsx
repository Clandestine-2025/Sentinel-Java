import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, MapPin, Clock, Star, Users, CheckCircle, ArrowRight } from "lucide-react";

export default function RequestSecurity() {
  return (
    <div className="min-h-screen bg-background tactical-grid">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <h1 className="text-lg font-bold text-foreground">SENTINEL</h1>
            </div>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/'}
              data-testid="button-back-home"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-6">
            Request Professional Security
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Get certified security professionals to your location in minutes. Whether you need personal protection, 
            event security, or emergency response - our vetted agents are ready to serve.
          </p>
          <Button 
            size="lg" 
            className="px-8 py-4 gradient-primary text-primary-foreground font-semibold"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-get-started-client"
          >
            <MapPin className="w-5 h-5 mr-2" />
            Get Started - Request Security
          </Button>
        </div>

        {/* Service Types */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-card border-border glass-effect">
            <CardHeader>
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-center text-foreground">Personal Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm text-center mb-4">
                Professional bodyguards for personal security, VIP protection, and high-risk situations.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Licensed security professionals
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Threat assessment included
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Discrete and professional
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardHeader>
              <div className="w-12 h-12 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-success" />
              </div>
              <CardTitle className="text-center text-foreground">Event Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm text-center mb-4">
                Comprehensive security coverage for events, parties, corporate functions, and gatherings.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Crowd control expertise
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Access control systems
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Emergency response ready
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardHeader>
              <div className="w-12 h-12 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-destructive" />
              </div>
              <CardTitle className="text-center text-foreground">Emergency Response</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm text-center mb-4">
                Immediate security response for urgent situations requiring professional intervention.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  24/7 rapid response
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Emergency coordination
                </li>
                <li className="flex items-center text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-success mr-2" />
                  Law enforcement liaison
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* How It Works for Clients */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Describe Your Needs</h3>
              <p className="text-muted-foreground text-sm">
                Tell us what type of security service you need, your location, and timeline.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-success">2</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Get Matched</h3>
              <p className="text-muted-foreground text-sm">
                Our system matches you with qualified security professionals in your area.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-warning">3</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Track Progress</h3>
              <p className="text-muted-foreground text-sm">
                Monitor your agent's arrival and communicate securely through the app.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-destructive">4</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Stay Protected</h3>
              <p className="text-muted-foreground text-sm">
                Receive professional security services with real-time support and monitoring.
              </p>
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Transparent Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Standard Security</CardTitle>
                <div className="text-3xl font-bold text-primary">$75<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Licensed security professional
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Basic threat assessment
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Mobile app communication
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    2-hour minimum
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border border-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Premium Security</CardTitle>
                  <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                </div>
                <div className="text-3xl font-bold text-primary">$125<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Elite security professional
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Comprehensive risk analysis
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Real-time GPS tracking
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Priority response
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Executive Protection</CardTitle>
                <div className="text-3xl font-bold text-primary">$200<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Executive protection specialist
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Advanced threat intelligence
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Secure transportation
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    24/7 on-call support
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Get Protected?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join thousands of satisfied clients who trust Sentinel for their security needs. 
                Professional protection is just minutes away.
              </p>
              <Button 
                size="lg" 
                className="px-8 py-4 gradient-primary text-primary-foreground font-semibold"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-start-request"
              >
                Start Your Security Request
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}