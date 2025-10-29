import { useState, useEffect } from 'react';
import { useCRM } from '@/contexts/CRMContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { ArrowUpCircle } from 'lucide-react';

interface PromoteContactModalProps {
  contactId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const PromoteContactModal = ({ contactId, open, onOpenChange }: PromoteContactModalProps) => {
  const { contacts, promoteContactToClient } = useCRM();
  const contact = contacts.find(c => c.id === contactId);
  const [clientName, setClientName] = useState('');

  useEffect(() => {
    if (contact) {
      // Pre-fill with company name if available
      setClientName(contact.company || '');
    }
  }, [contact]);

  if (!contact) return null;

  const handlePromote = () => {
    if (!clientName.trim()) {
      toast({
        title: 'Client name required',
        description: 'Please enter a client name.',
        variant: 'destructive',
      });
      return;
    }

    // TODO: replace with API call to POST /clients/promote
    promoteContactToClient(contactId, clientName);
    
    toast({
      title: 'Contact promoted!',
      description: `${contact.name} has been successfully promoted to a client.`,
      className: 'bg-success text-success-foreground',
    });
    
    onOpenChange(false);
    setClientName('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-success/10 flex items-center justify-center">
              <ArrowUpCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <DialogTitle>Promote to Client</DialogTitle>
              <DialogDescription>
                Convert this contact into a client
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="rounded-lg bg-accent/50 p-4 space-y-2">
            <h4 className="font-medium text-sm text-muted-foreground">Contact Details</h4>
            <div className="space-y-1">
              <p className="font-medium">{contact.name}</p>
              <p className="text-sm text-muted-foreground">{contact.position}</p>
              <p className="text-sm text-muted-foreground">{contact.email}</p>
              <p className="text-sm text-muted-foreground">{contact.phone}</p>
              {contact.company && (
                <p className="text-sm text-muted-foreground">Company: {contact.company}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="clientName">Client Name *</Label>
            <Input
              id="clientName"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Enter client/company name"
              required
            />
            <p className="text-xs text-muted-foreground">
              This will be the name of the new client account
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handlePromote} className="button-scale bg-success hover:bg-success/90">
            <ArrowUpCircle className="h-4 w-4 mr-2" />
            Confirm Promote
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
