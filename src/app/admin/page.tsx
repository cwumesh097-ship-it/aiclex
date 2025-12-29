'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, DocumentData, doc, updateDoc } from 'firebase/firestore';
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
import { Loader2, Users, CheckCircle, XCircle, Eye, PhoneOff, Contact, Download } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';
import { LeadDetailDialog } from '@/components/lead-detail-dialog';

export type LeadStatus = 'New' | 'Qualified' | 'Contacted' | 'Not Connected' | 'Disqualified';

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
  const { user, loading: userLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useAuth();
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const leadsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'leads'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: leads, loading: leadsLoading } = useCollection<Lead>(leadsQuery);

  useEffect(() => {
    if (!userLoading && !user) {
      router.push('/login');
    }
  }, [user, userLoading, router]);

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };
  
  const handleUpdateStatus = async (leadId: string, status: LeadStatus) => {
    if (!firestore) return;
    const leadRef = doc(firestore, 'leads', leadId);
    try {
      await updateDoc(leadRef, { status });
      setSelectedLead(prev => prev ? { ...prev, status } : null);
    } catch (error) {
      console.error('Error updating lead status:', error);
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
    if (!leads) return { total: 0, qualified: 0, notConnected: 0, contacted: 0, new: 0, disqualified: 0 };
    return leads.reduce((acc, lead) => {
      acc.total++;
      if (lead.status === 'Qualified') acc.qualified++;
      else if (lead.status === 'Not Connected') acc.notConnected++;
      else if (lead.status === 'Contacted') acc.contacted++;
      else if (lead.status === 'New') acc.new++;
      else if (lead.status === 'Disqualified') acc.disqualified++;
      return acc;
    }, { total: 0, qualified: 0, notConnected: 0, contacted: 0, new: 0, disqualified: 0 });
  }, [leads]);
  
  const statusConfig: Record<LeadStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className?: string }> = {
    'New': { variant: 'secondary', className: 'bg-blue-100 text-blue-800 border-blue-300' },
    'Qualified': { variant: 'default', className: 'bg-green-100 text-green-800 border-green-300' },
    'Contacted': { variant: 'default', className: 'bg-purple-100 text-purple-800 border-purple-300' },
    'Not Connected': { variant: 'outline', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    'Disqualified': { variant: 'destructive', className: 'bg-red-100 text-red-800 border-red-300' },
  };

  if (userLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col min-h-screen bg-secondary/30">
        <Header />
        <main className="container mx-auto py-10 flex-grow">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold font-headline text-primary">
              Leads Dashboard
            </h1>
            <div className="flex items-center gap-2">
              <Button onClick={handleExportToCSV} variant="outline" className="bg-background shadow-sm" disabled={!leads || leads.length === 0}>
                <Download className="mr-2 h-4 w-4" />
                Export to CSV
              </Button>
              <Button onClick={handleSignOut} variant="outline" className="bg-background shadow-sm">
                Sign Out
              </Button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5 mb-8 animate-in fade-in-50 duration-500">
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
                <CardTitle className="text-sm font-medium">Qualified Leads</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.qualified}</div>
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
                <PhoneOff className="h-4 w-4 text-yellow-500" />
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
        </main>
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
