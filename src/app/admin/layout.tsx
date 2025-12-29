
'use client';

import { useUser } from '@/firebase';
import { AdminLayout as AdminLayoutComponent } from '@/components/layout/admin-layout';
import { Loader2, ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin, loading: userLoading } = useUser();
  const router = useRouter();

  if (userLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-1 items-center justify-center bg-secondary/30">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-4">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-col flex-1 items-center justify-center bg-secondary/30 text-center p-4">
          <ShieldX className="h-16 w-16 text-destructive mb-4" />
          <h1 className="text-2xl font-bold">Access Denied</h1>
          <p className="text-muted-foreground">
            You do not have permission to view this page.
          </p>
          <Button onClick={() => router.push('/login')} className="mt-6">
            Return to Login
          </Button>
        </div>
      </div>
    );
  }

  return <AdminLayoutComponent>{children}</AdminLayoutComponent>;
}
