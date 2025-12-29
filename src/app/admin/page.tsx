'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, DocumentData } from 'firebase/firestore';
import { updateLeadStatus } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, Users, CheckCircle, Eye, PhoneOff, Contact, Download, UserCheck, ShieldX } from 'lucide-react';
import { LeadDetailDialog } from '@/components/lead-detail-dialog';

export type LeadStatus = 'New' | 'Qualified' | 'Approved' | 'Contacted' | 'Not Connected' | 'Disqualified';

export interface Lead extends DocumentData {
  id: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  currentRole: string;
  cityAndCountry: string;
  worksWithClients: 'Yes' | 'No';
  partnershipPreference: 'Referral' | 'Sales' | 'Both';
  status: LeadStatus;
  statusReason: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
}

function AdminDashboard() {
  const { user, isAdmin, loading: userLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const leadsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'leads'), orderBy('createdAt', 'desc'));
  }, [firestore, isAdmin]);

  const { data: leads, loading: leadsLoading, setData: setLeads } = useCollection<Lead>(leadsQuery);

  useEffect(() => {
    if (!userLoading && !isAdmin) {
      router.push('/login');
    }
  }, [user, isAdmin, userLoading, router]);

  const handleUpdateStatus = async (leadId: string, status: LeadStatus) => {
    const leadToUpdate = leads?.find(l => l.id === leadId);
    if (!firestore || !leadToUpdate) return;
    
    // Optimistically update UI
    const originalLeads = leads;
    const newLeads = originalLeads!.map(l => l.id === leadId ? {...l, status} : l);
    setLeads(newLeads);
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => prev ? { ...prev, status } : null);
    }
    
    const result = await updateLeadStatus(leadId, status, { email: leadToUpdate.emailAddress, name: leadToUpdate.fullName });
    
    if (result.success) {
      toast({
        title: 'Status Updated',
        description: `${leadToUpdate.fullName}'s status is now ${status}.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      // Revert optimistic update on failure
      setLeads(originalLeads);
      if (selectedLead && selectedLead.id === leadId) {
        setSelectedLead(leadToUpdate);
      }
    }
  };

  const handleExportToCSV = () => {
    if (!leads) return;

    const headers = [
      'ID', 'Full Name', 'Email', 'Phone', 'Location', 'Role', 
      'Works With Clients', 'Partnership Preference', 'Status', 
      'AI Reason', 'Applied At'
    ];
    
    const csvRows = [headers.join(',')];

    leads.forEach(lead => {
      const createdAt = lead.createdAt ? new Date(lead.createdAt.seconds * 1000).toISOString() : 'N/A';
      const row = [
        lead.id,
        `"${lead.fullName.replace(/"/g, '""')}"`,
        lead.emailAddress,
        lead.phoneNumber,
        `"${lead.cityAndCountry.replace(/"/g, '""')}"`,
        lead.currentRole,
        lead.worksWithClients,
        lead.partnershipPreference,
        lead.status,
        `"${lead.statusReason.replace(/"/g, '""')}"`,
        createdAt
      ].join(',');
      csvRows.push(row);
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `leads_export_${new Date().toISOString().slice(0,10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const summaryStats = useMemo(() => {
    if (!leads) return { total: 0, new: 0, qualified: 0, approved: 0, contacted: 0, notConnected: 0, disqualified: 0 };
    return leads.reduce((acc, lead) => {
      acc.total++;
      if (lead.status === 'New') acc.new++;
      else if (lead.status === 'Qualified') acc.qualified++;
      else if (lead.status === 'Approved') acc.approved++;
      else if (lead.status === 'Contacted') acc.contacted++;
      else if (lead.status === 'Not Connected') acc.notConnected++;
      else if (lead.status === 'Disqualified') acc.disqualified++;
      return acc;
    }, { total: 0, new: 0, qualified: 0, approved: 0, contacted: 0, notConnected: 0, disqualified: 0 });
  }, [leads]);
  
  const statusConfig: Record<LeadStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className?: string }> = {
    'New': { variant: 'secondary', className: 'bg-blue-100 text-blue-800 border-blue-300' },
    'Qualified': { variant: 'default', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    'Approved': { variant: 'default', className: 'bg-green-100 text-green-800 border-green-300' },
    'Contacted': { variant: 'default', className: 'bg-purple-100 text-purple-800 border-purple-300' },
    'Not Connected': { variant: 'outline', className: 'bg-orange-100 text-orange-800 border-orange-300' },
    'Disqualified': { variant: 'destructive', className: 'bg-red-100 text-red-800 border-red-300' },
  };

  if (userLoading) {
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
    <>
      <div className="container mx-auto py-10">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold font-headline text-primary">
              Leads Dashboard
            </h1>
            <Button onClick={handleExportToCSV} variant="outline" className="bg-background shadow-sm" disabled={!leads || leads.length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Export to CSV
            </Button>
          </div>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6 mb-8 animate-in fade-in-50 duration-500">
            <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.total}</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">New</CardTitle>
                <Users className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.new}</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">AI Qualified</CardTitle>
                <CheckCircle className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.qualified}</div>
              </CardContent>
            </Card>
             <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Approved</CardTitle>
                <UserCheck className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.approved}</div>
              </CardContent>
            </Card>
             <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contacted</CardTitle>
                <Contact className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.contacted}</div>
              </CardContent>
            </Card>
            <Card className="shadow-lg border-border/60">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Not Connected</CardTitle>
                <PhoneOff className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.notConnected}</div>
              </CardContent>
            </Card>
          </div>

          {/* Leads Table */}
          <Card className="shadow-xl border-border/60 animate-in fade-in-50 duration-700">
            <CardHeader>
              <CardTitle>All Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">Full Name</TableHead>
                      <TableHead className="font-semibold">Email</TableHead>
                      <TableHead className="font-semibold">Role</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="text-center font-semibold">Status</TableHead>
                      <TableHead className="text-right font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leadsLoading ? (
                      <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center">
                          <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" />
                        </TableCell>
                      </TableRow>
                    ) : leads && leads.length > 0 ? (
                      leads.map((lead, index) => (
                        <TableRow key={lead.id} className="animate-in fade-in-0 duration-300" style={{animationDelay: `${index * 50}ms`, animationFillMode: 'both'}}>
                          <TableCell className="font-medium">{lead.fullName}</TableCell>
                          <TableCell>{lead.emailAddress}</TableCell>
                          <TableCell>{lead.currentRole}</TableCell>
                          <TableCell>
                            {lead.createdAt
                              ? new Date(lead.createdAt.seconds * 1000).toLocaleDateString()
                              : 'N/A'}
                          </TableCell>
                          <TableCell className="text-center">
                             <Badge variant={statusConfig[lead.status]?.variant || 'default'} className={statusConfig[lead.status]?.className}>
                              {lead.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => setSelectedLead(lead)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="h-24 text-center">
                          No leads found yet. New applications will appear here.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
      </div>
       {selectedLead && (
        <LeadDetailDialog
          lead={selectedLead}
          isOpen={!!selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}
    </>
  );
}

export default AdminDashboard;

    