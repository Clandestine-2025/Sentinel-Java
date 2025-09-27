import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Star, Award, Clock, Users, CheckCircle, ArrowRight, DollarSign } from "lucide-react";

export default function BecomeAgent() {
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
            Become a Security Professional
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our elite network of certified security professionals. Earn competitive rates while providing 
            essential protection services to clients who need them most. Make a difference and build your career.
          </p>
          <Button 
            size="lg" 
            className="px-8 py-4 gradient-primary text-primary-foreground font-semibold"
            onClick={() => window.location.href = '/agent-application'}
            data-testid="button-apply-now"
          >
            <Shield className="w-5 h-5 mr-2" />
            Apply to Become an Agent
          </Button>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">High Earnings</h3>
              <p className="text-muted-foreground text-sm">
                Earn $30-80/hour based on your experience and certifications.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Flexible Schedule</h3>
              <p className="text-muted-foreground text-sm">
                Choose your own hours and accept jobs that fit your schedule.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-warning" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Career Growth</h3>
              <p className="text-muted-foreground text-sm">
                Advance your career with training opportunities and certifications.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border glass-effect">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Community</h3>
              <p className="text-muted-foreground text-sm">
                Join a network of elite security professionals nationwide.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Requirements */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Agent Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Minimum Qualifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    21+ years of age
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    Clean criminal background check
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    Valid security guard license
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    Physical fitness requirements
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    Reliable transportation
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-5 h-5 text-success mr-3" />
                    Professional communication skills
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Preferred Qualifications</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    Military or law enforcement background
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    Advanced security certifications
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    Firearms license and training
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    First aid/CPR certification
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    Executive protection experience
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <Star className="w-5 h-5 text-warning mr-3" />
                    Multi-language capabilities
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Application Process */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Application Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Apply Online</h3>
              <p className="text-muted-foreground text-sm">
                Submit your application with required documents and certifications.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-success/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-success">2</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Background Check</h3>
              <p className="text-muted-foreground text-sm">
                Comprehensive background verification and reference checks.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-warning/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-warning">3</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Interview</h3>
              <p className="text-muted-foreground text-sm">
                Virtual or in-person interview to assess qualifications and fit.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-destructive/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-destructive">4</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Training</h3>
              <p className="text-muted-foreground text-sm">
                Complete platform training and certification programs.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">5</span>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Start Working</h3>
              <p className="text-muted-foreground text-sm">
                Go live on the platform and start accepting security assignments.
              </p>
            </div>
          </div>
        </div>

        {/* Earning Potential */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Earning Potential</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Entry Level</CardTitle>
                <div className="text-3xl font-bold text-primary">$30-45<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Basic security guard certification</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Event security
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Patrol services
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Basic protection
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border border-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-foreground">Experienced</CardTitle>
                  <Badge className="bg-primary text-primary-foreground">Most Common</Badge>
                </div>
                <div className="text-3xl font-bold text-primary">$50-65<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Advanced certifications + experience</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Personal protection
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Corporate security
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Emergency response
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Elite</CardTitle>
                <div className="text-3xl font-bold text-primary">$70-85<span className="text-lg text-muted-foreground">/hour</span></div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">Executive protection specialist</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    VIP protection
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    High-risk assignments
                  </li>
                  <li className="flex items-center text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-success mr-2" />
                    Specialized skills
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
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Start Your Security Career?</h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join hundreds of security professionals who are building successful careers with Sentinel. 
                Your expertise is needed and valued.
              </p>
              <Button 
                size="lg" 
                className="px-8 py-4 gradient-primary text-primary-foreground font-semibold"
                onClick={() => window.location.href = '/agent-application'}
                data-testid="button-start-application"
              >
                Start Your Application
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <p className="text-muted-foreground text-sm mt-4">
                Application review typically takes 3-5 business days
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}