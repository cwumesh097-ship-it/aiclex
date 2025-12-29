'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Lead, LeadStatus } from '@/app/admin/page';

type LeadDetailDialogProps = {
  lead: Lead;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (leadId: string, status: LeadStatus) => void;
};

export function LeadDetailDialog({ lead, isOpen, onClose, onUpdateStatus }: LeadDetailDialogProps) {
  const statusOptions: LeadStatus[] = ['New', 'Qualified', 'Contacted', 'Not Connected', 'Disqualified'];

  const statusConfig: Record<LeadStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className?: string }> = {
    'New': { variant: 'secondary', className: 'bg-blue-100 text-blue-800 border-blue-300' },
    'Qualified': { variant: 'default', className: 'bg-green-100 text-green-800 border-green-300' },
    'Contacted': { variant: 'default', className: 'bg-purple-100 text-purple-800 border-purple-300' },
    'Not Connected': { variant: 'outline', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    'Disqualified': { variant: 'destructive', className: 'bg-red-100 text-red-800 border-red-300' },
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{lead.fullName}</DialogTitle>
          <DialogDescription>
            {lead.emailAddress} &middot; {lead.phoneNumber}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Status</span>
            <div className="col-span-3 flex items-center gap-2">
               <Badge variant={statusConfig[lead.status]?.variant || 'default'} className={statusConfig[lead.status]?.className}>
                {lead.status}
              </Badge>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <span className="text-right text-sm font-medium text-muted-foreground">AI Reason</span>
             <p className="col-span-3 text-sm">{lead.statusReason}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Location</span>
            <p className="col-span-3 text-sm">{lead.cityAndCountry}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Role</span>
            <p className="col-span-3 text-sm">{lead.currentRole}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Works w/ Clients</span>
            <p className="col-span-3 text-sm">{lead.worksWithClients}</p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Preference</span>
            <p className="col-span-3 text-sm">{lead.partnershipPreference}</p>
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <span className="text-right text-sm font-medium text-muted-foreground">Applied On</span>
            <p className="col-span-3 text-sm">
                {lead.createdAt ? new Date(lead.createdAt.seconds * 1000).toLocaleString() : 'N/A'}
            </p>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
             <span className="text-right text-sm font-medium text-muted-foreground">Update Status</span>
             <div className='col-span-3'>
                <Select
                    defaultValue={lead.status}
                    onValueChange={(newStatus: LeadStatus) => onUpdateStatus(lead.id, newStatus)}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="Change status..." />
                    </SelectTrigger>
                    <SelectContent>
                        {statusOptions.map(option => (
                            <SelectItem key={option} value={option}>{option}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
