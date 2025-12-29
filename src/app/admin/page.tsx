'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, DocumentData } from 'firebase/firestore';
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
import { Loader2, Users, CheckCircle, XCircle } from 'lucide-react';
import { Header } from '@/components/layout/header';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase/provider';

interface Lead extends DocumentData {
  id: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  currentRole: string;
  partnershipPreference: string;
  qualified: boolean;
  qualificationReason: string;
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

  const summaryStats = useMemo(() => {
    if (!leads) return { total: 0, qualified: 0, notQualified: 0 };
    const qualified = leads.filter(lead => lead.qualified).length;
    return {
      total: leads.length,
      qualified,
      notQualified: leads.length - qualified,
    };
  }, [leads]);

  if (userLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="container mx-auto py-10 flex-grow">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold font-headline text-primary">
            Leads Dashboard
          </h1>
          <Button onClick={handleSignOut} variant="outline" className="bg-background shadow-sm">
            Sign Out
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-8 animate-in fade-in-50 duration-500">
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
              <CardTitle className="text-sm font-medium">Qualified Leads</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.qualified}</div>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-border/60">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Not Qualified</CardTitle>
              <XCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{leadsLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : summaryStats.notQualified}</div>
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
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leadsLoading ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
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
                           <Badge variant={lead.qualified ? 'default' : 'destructive'}>
                            {lead.qualified ? 'Qualified' : 'Not Qualified'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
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
  );
}

export default AdminDashboard;