'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { Lead, LeadStatus } from '@/app/admin/page';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, DocumentData } from 'firebase/firestore';
import { addComment } from '@/firebase/firestore/comments';
import { Loader2 } from 'lucide-react';


interface Comment extends DocumentData {
  id: string;
  text: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  } | null;
}

type LeadDetailDialogProps = {
  lead: Lead;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (leadId: string, status: LeadStatus) => void;
};

export function LeadDetailDialog({ lead, isOpen, onClose, onUpdateStatus }: LeadDetailDialogProps) {
  const [newComment, setNewComment] = useState('');
  const [isAddingComment, setIsAddingComment] = useState(false);
  const firestore = useFirestore();
  
  const statusOptions: LeadStatus[] = ['New', 'Qualified', 'Approved', 'Contacted', 'Not Connected', 'Disqualified'];

  const commentsQuery = useMemoFirebase(() => {
    if (!firestore || !lead?.id) return null;
    return query(collection(firestore, 'leads', lead.id, 'comments'), orderBy('createdAt', 'desc'));
  }, [firestore, lead?.id]);

  const { data: comments, loading: commentsLoading } = useCollection<Comment>(commentsQuery);

  const handleAddComment = async () => {
    if (!newComment.trim() || !lead?.id || !firestore) return;
    setIsAddingComment(true);
    try {
      // Directly call the client-side function
      await addComment(firestore, lead.id, newComment);
      setNewComment('');
    } catch (error) {
      console.error("Failed to add comment:", error);
    } finally {
      setIsAddingComment(false);
    }
  };

  const statusConfig: Record<LeadStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className?: string }> = {
    'New': { variant: 'secondary', className: 'bg-blue-100 text-blue-800 border-blue-300' },
    'Qualified': { variant: 'default', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    'Approved': { variant: 'default', className: 'bg-green-100 text-green-800 border-green-300' },
    'Contacted': { variant: 'default', className: 'bg-purple-100 text-purple-800 border-purple-300' },
    'Not Connected': { variant: 'outline', className: 'bg-orange-100 text-orange-800 border-orange-300' },
    'Disqualified': { variant: 'destructive', className: 'bg-red-100 text-red-800 border-red-300' },
  };
  
  if (!lead) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">{lead.fullName}</DialogTitle>
          <DialogDescription>
            {lead.emailAddress} &middot; {lead.phoneNumber}
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-6">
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
                        value={lead.status}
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

            <Separator className="my-4" />

            <div>
                <h3 className="text-lg font-semibold mb-4 text-center">Comments</h3>
                <div className="space-y-4">
                    <Textarea
                        placeholder="Add a new comment about your interaction with the lead..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="min-h-[80px]"
                    />
                    <Button onClick={handleAddComment} disabled={isAddingComment || !newComment.trim()} className="w-full">
                        {isAddingComment && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Add Comment
                    </Button>
                </div>

                <div className="mt-6 space-y-4">
                {commentsLoading && <div className="text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-primary" /></div>}
                {!commentsLoading && comments && comments.length === 0 && (
                    <p className="text-center text-sm text-muted-foreground">No comments yet.</p>
                )}
                {comments?.map(comment => (
                    <div key={comment.id} className="text-sm p-3 rounded-md bg-secondary/50 border border-border">
                        <p className="text-foreground">{comment.text}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                            {comment.createdAt ? new Date(comment.createdAt.seconds * 1000).toLocaleString() : '...'}
                        </p>
                    </div>
                ))}
                </div>
            </div>

            </div>
        </ScrollArea>

        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
