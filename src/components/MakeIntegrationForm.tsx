import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send, CheckCircle, Settings, Database, Mail } from "lucide-react";

const MakeIntegrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });
  const [webhookUrl, setWebhookUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!webhookUrl) {
      toast({
        title: "Webhook URL Required",
        description: "Please enter your Make webhook URL before submitting the form.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.name || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in both name and email fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          timestamp: new Date().toISOString(),
          source: "Make Integration Demo",
        }),
      });

      // Reset form
      setFormData({ name: "", email: "" });
      
      toast({
        title: "Form Submitted Successfully!",
        description: "Your data has been sent to Make. Check your Google Sheet and email for updates.",
      });
      
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Submission Error",
        description: "There was an error submitting the form. Please check your webhook URL and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary-glow/5 to-accent/10 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Make Tool Integration Demo
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Connect a web form to Google Sheets and email notifications using Make (formerly Integromat)
          </p>
        </div>

        {/* Integration Flow Visualization */}
        <Card className="bg-gradient-card shadow-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-primary" />
              Automation Flow
            </CardTitle>
            <CardDescription>
              This demo shows how data flows from form submission to Google Sheets and email notification
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between max-w-2xl mx-auto">
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Send className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Form Submit</span>
              </div>
              
              <div className="flex-1 h-px bg-gradient-to-r from-primary to-accent mx-4"></div>
              
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center">
                  <Settings className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Make Webhook</span>
              </div>
              
              <div className="flex-1 h-px bg-gradient-to-r from-accent to-primary mx-4"></div>
              
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <Database className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Google Sheets</span>
              </div>
              
              <div className="flex-1 h-px bg-gradient-to-r from-primary to-accent mx-4"></div>
              
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center">
                  <Mail className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium">Email Alert</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Webhook Configuration */}
          <Card className="bg-gradient-card shadow-card border-0">
            <CardHeader>
              <CardTitle>Step 1: Configure Webhook URL</CardTitle>
              <CardDescription>
                Enter your Make webhook URL to receive form submissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="webhook">Make Webhook URL</Label>
                <Input
                  id="webhook"
                  type="url"
                  placeholder="https://hook.eu1.make.com/..."
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="bg-input shadow-sm"
                />
              </div>
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  💡 <strong>Tip:</strong> Get this URL from your Make scenario's webhook trigger module
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card className="bg-gradient-card shadow-card border-0">
            <CardHeader>
              <CardTitle>Step 2: Submit Test Data</CardTitle>
              <CardDescription>
                Fill out this form to test the integration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-input shadow-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-input shadow-sm"
                  />
                </div>

                <Button 
                  type="submit" 
                  variant="hero" 
                  size="lg" 
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending to Make...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Form
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="bg-gradient-card shadow-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-primary" />
              Setup Instructions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-primary">1. Create Make Scenario</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Add a Custom Webhook trigger</li>
                  <li>• Copy the webhook URL</li>
                  <li>• Test the webhook connection</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-primary">2. Connect Google Sheets</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Add Google Sheets module</li>
                  <li>• Create/select spreadsheet</li>
                  <li>• Map form fields to columns</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-semibold text-primary">3. Setup Email Notification</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Add Gmail/Email module</li>
                  <li>• Configure recipient email</li>
                  <li>• Customize email template</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MakeIntegrationForm;