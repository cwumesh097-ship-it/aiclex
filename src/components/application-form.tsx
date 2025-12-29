"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { submitApplication } from '@/app/actions';
import type { AutomatePartnerQualificationOutput } from '@/ai/flows/automate-partner-qualification';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PartyPopper } from 'lucide-react';

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Full name must be at least 2 characters." }),
  emailAddress: z.string().email({ message: "Please enter a valid email address." }),
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number." }),
  cityAndCountry: z.string().min(3, { message: "Please enter your city and country." }),
  currentRole: z.enum(['Agency', 'Freelancer', 'Consultant', 'Sales Professional'], { required_error: "Please select your current role."}),
  worksWithClients: z.enum(['Yes', 'No'], { required_error: "This field is required."}),
  partnershipPreference: z.enum(['Referral', 'Sales', 'Both'], { required_error: "Please select your partnership type."}),
});

type ApplicationFormValues = z.infer<typeof formSchema>;

type ApplicationFormProps = {
  onQualify: (qualified: boolean) => void;
};

export function ApplicationForm({ onQualify }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<(AutomatePartnerQualificationOutput & { qualified: boolean }) | null>(null);
  const { toast } = useToast();

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      emailAddress: "",
      phoneNumber: "",
      cityAndCountry: "",
    },
  });

  async function onSubmit(values: ApplicationFormValues) {
    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const result = await submitApplication(values as any);
      if (result.error) {
        throw new Error(result.error);
      }
      if (result.data) {
        const qualified = result.data.status === 'Qualified';
        setSubmissionResult({ ...result.data, qualified });
        onQualify(qualified);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: (error as Error).message || "There was a problem with your submission. Please try again.",
      });
      setSubmissionResult(null);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submissionResult) {
    return (
      <Card className="w-full max-w-lg mx-auto bg-card shadow-2xl animate-in fade-in-50 duration-500">
        <CardHeader className="items-center text-center p-6">
            <PartyPopper className="w-12 h-12 text-accent mb-4" />
            <CardTitle className="font-headline text-2xl">Thank You for Applying!</CardTitle>
            <CardDescription className="text-base mt-2">
                Our team will review your details and contact you shortly.
                {submissionResult.qualified && " In the meantime, you're approved to schedule a call below."}
            </CardDescription>
        </CardHeader>
        <CardContent className="p-6 pt-0">
            <div className="text-sm bg-secondary p-4 rounded-md text-secondary-foreground border border-border">
              <p className="font-semibold mb-1">AI Assessment:</p> 
              <p className="text-muted-foreground">{submissionResult.reason}</p>
            </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-lg mx-auto bg-card shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Partner Application Form</CardTitle>
        <CardDescription>Fill out the form to start your partnership journey.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="fullName" render={({ field }) => (
              <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="emailAddress" render={({ field }) => (
              <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input placeholder="you@company.com" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="phoneNumber" render={({ field }) => (
              <FormItem><FormLabel>Phone / WhatsApp Number</FormLabel><FormControl><Input placeholder="+1 123 456 7890" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
             <FormField control={form.control} name="cityAndCountry" render={({ field }) => (
              <FormItem><FormLabel>City & Country</FormLabel><FormControl><Input placeholder="San Francisco, USA" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="currentRole" render={({ field }) => (
              <FormItem><FormLabel>Current Role</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select your role" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Agency">Agency</SelectItem><SelectItem value="Freelancer">Freelancer</SelectItem><SelectItem value="Consultant">Consultant</SelectItem><SelectItem value="Sales Professional">Sales Professional</SelectItem></SelectContent></Select><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="worksWithClients" render={({ field }) => (
              <FormItem className="space-y-3"><FormLabel>Do you already work with business clients?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex space-x-4"><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-2 space-y-0"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="partnershipPreference" render={({ field }) => (
              <FormItem><FormLabel>How would you like to partner?</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select a partnership type" /></SelectTrigger></FormControl><SelectContent><SelectItem value="Referral">Referral</SelectItem><SelectItem value="Sales">Sales</SelectItem><SelectItem value="Both">Both</SelectItem></SelectContent></Select><FormMessage /></FormItem>
            )} />

            <Button type="submit" disabled={isSubmitting} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-base py-6">
              {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait</> : "Apply for Channel Partnership"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
