'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, DocumentData, getDocs, collectionGroup } from 'firebase/firestore';
import { Loader2, Users, ShieldX } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Partner extends DocumentData {
  id: string;
  name: string;
  email: string;
  leadId: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
}

function AdminPartnersPage() {
  const { user, isAdmin, loading: userLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();

  const partnersQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin) return null;
    return query(collection(firestore, 'partners'), orderBy('createdAt', 'desc'));
  }, [firestore, isAdmin]);

  const { data: partners, loading: partnersLoading } = useCollection<Partner>(partnersQuery);

  useEffect(() => {
    if (!userLoading && !isAdmin) {
      router.push('/login');
    }
  }, [user, isAdmin, userLoading, router]);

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
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">
          Partners
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5 mb-8">
        <Card className="shadow-lg border-border/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Partners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{partnersLoading ? <Loader2 className="h-7 w-7 animate-spin" /> : partners?.length ?? 0}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-xl border-border/60">
        <CardHeader>
          <CardTitle>All Approved Partners</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold">Full Name</TableHead>
                  <TableHead className="font-semibold">Email</TableHead>
                  <TableHead className="font-semibold">Joined On</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {partnersLoading ? (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      <Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" />
                    </TableCell>
                  </TableRow>
                ) : partners && partners.length > 0 ? (
                  partners.map((partner) => (
                    <TableRow key={partner.id}>
                      <TableCell className="font-medium">{partner.name}</TableCell>
                      <TableCell>{partner.email}</TableCell>
                      <TableCell>
                        {partner.createdAt
                          ? new Date(partner.createdAt.seconds * 1000).toLocaleDateString()
                          : 'N/A'}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center">
                      No partners found yet. Approved leads will appear here after they register.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default AdminPartnersPage;

    