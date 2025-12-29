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
import { Loader2 } from 'lucide-react';
import { getTrackingScripts, saveTrackingScripts, TrackingSettings } from '@/app/actions';

function AdminSettingsPage() {
  const { user, loading: userLoading } = useUser();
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
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  useEffect(() => {
    if (user) {
      setIsLoading(true);
      getTrackingScripts()
        .then((data) => {
          if (data) {
            setSettings(data);
          }
        })
        .finally(() => setIsLoading(false));
    }
  }, [user]);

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
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-4xl font-bold font-headline text-primary mb-8">
        Tracking Settings
      </h1>
      <Card className="max-w-4xl mx-auto shadow-xl border-border/60">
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
              value={settings.headScript}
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
              value={settings.bodyScript}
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
              value={settings.eventScript}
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
            Save Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminSettingsPage;
