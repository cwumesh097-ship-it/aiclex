'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, ShieldX } from 'lucide-react';
import { getTrackingScripts, saveTrackingScripts, TrackingSettings } from '@/app/actions';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const applicationReceivedEmailBody = (name: string) => `Hi ${name},\n\nThank you for applying to the Aiclex Partner Program. We have received your application and our team will review it shortly. We will get back to you with the next steps.\n\nBest regards,\nThe Aiclex Team`;
const applicationApprovedEmailBody = (name: string) => `Hi ${name},\n\nCongratulations! We are thrilled to inform you that your application to the Aiclex Partner Program has been approved. Welcome to the team!\n\nYou can now schedule a discovery call to get started.\n\nBest regards,\nThe Aiclex Team`;


function AdminSettingsPage() {
  const { user, isAdmin, loading: userLoading } = useUser();
  const router = useRouter();
  const [settings, setSettings] = useState<TrackingSettings>({
    headScript: '',
    bodyScript: '',
    eventScript: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!userLoading && !isAdmin) {
      router.push('/login');
    }
  }, [user, isAdmin, userLoading, router]);

  useEffect(() => {
    if (user && isAdmin) {
      setIsLoading(true);
      getTrackingScripts()
        .then((data) => {
          if (data) {
            setSettings(data);
          }
        })
        .finally(() => setIsLoading(false));
    }
  }, [user, isAdmin]);

  const handleSave = async () => {
    setIsSaving(true);
    const result = await saveTrackingScripts(settings);
    setIsSaving(false);

    if (result.success) {
      toast({
        title: 'Settings Saved',
        description: 'Your tracking scripts have been updated.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'Could not save settings.',
      });
    }
  };

  if (userLoading || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-secondary/30">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-4">Verifying access...</p>
      </div>
    );
  }

  if (!isAdmin) {
     return (
       <div className="flex flex-col items-center justify-center min-h-screen bg-secondary/30 text-center">
        <ShieldX className="h-16 w-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground">You do not have permission to view this page.</p>
        <Button onClick={() => router.push('/login')} className="mt-6">Return to Login</Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold font-headline text-primary mb-8">
        Settings
      </h1>
      <Tabs defaultValue="tracking" className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="tracking">Tracking</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="tracking">
          <Card className="shadow-xl border-border/60">
            <CardHeader>
              <CardTitle>Marketing & Analytics Scripts</CardTitle>
              <CardDescription>
                Add your tracking codes here. These will be injected into your site's pages.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="headScript">
                  Head Script (e.g., Google Analytics, Google Ads)
                </Label>
                <Textarea
                  id="headScript"
                  placeholder="<!-- Paste your scripts that go inside the <head> tag here -->"
                  className="font-code min-h-[150px] text-sm"
                  value={settings.headScript || ''}
                  onChange={(e) =>
                    setSettings({ ...settings, headScript: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bodyScript">
                  Body Script (e.g., Meta Pixel)
                </Label>
                <Textarea
                  id="bodyScript"
                  placeholder="<!-- Paste your scripts that go right after the <body> tag here -->"
                  className="font-code min-h-[150px] text-sm"
                  value={settings.bodyScript || ''}
                  onChange={(e) =>
                    setSettings({ ...settings, bodyScript: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="eventScript">
                  Conversion Event Script (e.g., Meta Pixel Lead Event)
                </Label>
                <Textarea
                  id="eventScript"
                  placeholder="fbq('track', 'Lead');"
                  className="font-code min-h-[100px] text-sm"
                  value={settings.eventScript || ''}
                  onChange={(e) =>
                    setSettings({ ...settings, eventScript: e.target.value })
                  }
                />
                <p className="text-xs text-muted-foreground pt-1">
                  This JavaScript code will run when a new lead application is successfully submitted.
                </p>
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Tracking Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
           <Card className="shadow-xl border-border/60">
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>
                Review the email templates sent to users. Full SMTP configuration would be managed here in a production environment.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Application Received Email</Label>
                    <div className="p-4 rounded-md border bg-secondary/50 text-sm">
                        <p className="font-semibold text-foreground mb-2">Subject: Your Aiclex Partner Application has been received!</p>
                        <pre className="whitespace-pre-wrap font-sans text-muted-foreground">{applicationReceivedEmailBody('{Applicant Name}')}</pre>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Application Approved Email</Label>
                    <div className="p-4 rounded-md border bg-secondary/50 text-sm">
                        <p className="font-semibold text-foreground mb-2">Subject: Congratulations! You're an Aiclex Partner!</p>
                        <pre className="whitespace-pre-wrap font-sans text-muted-foreground">{applicationApprovedEmailBody('{Applicant Name}')}</pre>
                    </div>
                </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default AdminSettingsPage;

    