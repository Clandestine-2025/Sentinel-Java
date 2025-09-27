import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Shield, CheckCircle } from "lucide-react";

export default function AgentApplication() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    zipCode: '',
    address: '',
    hasFirearmsLicense: '',
    militaryBackground: '',
    criminalHistory: '',
    experience: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const applicationMutation = useMutation({
    mutationFn: async (applicationData: any) => {
      const response = await apiRequest('POST', '/api/agent-applications', applicationData);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Application Submitted Successfully",
        description: "We'll review your application and contact you within 3-5 business days.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.zipCode) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in all required fields (Name, Email, Zip Code).",
        variant: "destructive",
      });
      return;
    }

    if (!formData.hasFirearmsLicense || !formData.militaryBackground || !formData.criminalHistory) {
      toast({
        title: "Missing Required Information",
        description: "Please answer all Yes/No questions.",
        variant: "destructive",
      });
      return;
    }

    // Convert form data to match database schema
    const submissionData = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      zipCode: formData.zipCode,
      address: formData.address || null,
      hasFirearmsLicense: formData.hasFirearmsLicense === 'yes',
      militaryBackground: formData.militaryBackground === 'yes',
      criminalHistory: formData.criminalHistory === 'yes',
      specializations: formData.experience,
      phone: '', // Not collected in simplified form
      city: '',
      state: '',
      dateOfBirth: '',
      hasSecurityLicense: false,
      securityLicenseNumber: '',
      firearmsLicenseNumber: '',
      militaryBranch: '',
      lawEnforcementBackground: false,
      lawEnforcementAgency: '',
      yearsExperience: '',
      availability: '',
      transportation: '',
      emergencyContact: '',
      emergencyPhone: '',
      criminalDetails: '',
      references: '',
      motivation: '',
      agreeToBackground: true,
      agreeToTerms: true
    };

    applicationMutation.mutate(submissionData);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background tactical-grid">
        <header className="bg-card border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <h1 className="text-lg font-bold text-foreground">SENTINEL</h1>
            </div>
          </div>
        </header>

        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="bg-card border-border text-center">
            <CardContent className="p-12">
              <div className="w-16 h-16 mx-auto mb-6 bg-success/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-success" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">Application Submitted Successfully!</h1>
              <p className="text-muted-foreground mb-6">
                Thank you for your interest in joining Sentinel's network of security professionals. 
                We've received your application and will review it within 3-5 business days.
              </p>
              <p className="text-muted-foreground mb-8">
                Our team will contact you via email to discuss next steps in the process.
              </p>
              <Button 
                onClick={() => window.location.href = '/'}
                className="gradient-primary text-primary-foreground"
                data-testid="button-back-home"
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background tactical-grid">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 gradient-primary rounded-full flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <h1 className="text-lg font-bold text-foreground">SENTINEL</h1>
            </div>
            <Button 
              variant="outline" 
              onClick={() => window.location.href = '/become-agent'}
              data-testid="button-back"
            >
              Back
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Security Professional Application</h1>
          <p className="text-muted-foreground">
            Complete this quick application to join our network of security professionals. 
            All fields marked with * are required.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-foreground">First Name *</Label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="mt-1 bg-input border-border"
                    placeholder="Enter your first name"
                    data-testid="input-first-name"
                  />
                </div>
                <div>
                  <Label className="text-sm font-medium text-foreground">Last Name *</Label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="mt-1 bg-input border-border"
                    placeholder="Enter your last name"
                    data-testid="input-last-name"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground">Email Address *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="mt-1 bg-input border-border"
                  placeholder="Enter your email address"
                  data-testid="input-email"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground">ZIP Code *</Label>
                <Input
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  className="mt-1 bg-input border-border"
                  placeholder="Enter your ZIP code"
                  data-testid="input-zipcode"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground">Address (Optional)</Label>
                <Input
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="mt-1 bg-input border-border"
                  placeholder="Enter your full address"
                  data-testid="input-address"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Background Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-foreground mb-3 block">Do you have a Gun License? *</Label>
                <RadioGroup
                  value={formData.hasFirearmsLicense}
                  onValueChange={(value) => handleInputChange('hasFirearmsLicense', value)}
                  data-testid="radio-gun-license"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="gun-yes" />
                    <Label htmlFor="gun-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="gun-no" />
                    <Label htmlFor="gun-no">No</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground mb-3 block">Are you Former Military? *</Label>
                <RadioGroup
                  value={formData.militaryBackground}
                  onValueChange={(value) => handleInputChange('militaryBackground', value)}
                  data-testid="radio-military"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="military-yes" />
                    <Label htmlFor="military-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="military-no" />
                    <Label htmlFor="military-no">No</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground mb-3 block">Do you have a Felony Criminal Record? *</Label>
                <RadioGroup
                  value={formData.criminalHistory}
                  onValueChange={(value) => handleInputChange('criminalHistory', value)}
                  data-testid="radio-criminal-record"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="criminal-yes" />
                    <Label htmlFor="criminal-yes">Yes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="criminal-no" />
                    <Label htmlFor="criminal-no">No</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Experience & Qualifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label className="text-sm font-medium text-foreground">Security/Bodyguard Experience or CV</Label>
                <Textarea
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  placeholder="Please describe your relevant security or bodyguard experience, certifications, training, or paste your CV here..."
                  className="mt-1 bg-input border-border min-h-[120px]"
                  rows={6}
                  data-testid="textarea-experience"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Include any relevant experience, certifications, training programs, or simply paste your full CV/resume.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button
              type="submit"
              size="lg"
              className="px-12 py-4 gradient-primary text-primary-foreground font-semibold"
              disabled={applicationMutation.isPending}
              data-testid="button-submit-application"
            >
              {applicationMutation.isPending ? 'Submitting Application...' : 'Submit Application'}
            </Button>
            <p className="text-muted-foreground text-sm mt-4">
              We'll review your application and contact you within 3-5 business days
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}