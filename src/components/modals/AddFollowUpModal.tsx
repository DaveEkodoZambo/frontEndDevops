import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

interface AddFollowUpModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const AddFollowUpModal = ({ open, onOpenChange }: AddFollowUpModalProps) => {
  const { contacts, addFollowUp } = useCRM();
  const [formData, setFormData] = useState({
    contactId: '',
    date: '',
    type: 'Call' as 'Call' | 'Email' | 'Meeting',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const contact = contacts.find(c => c.id === formData.contactId);
    if (!contact) {
      toast({
        title: 'Error',
        description: 'Please select a valid contact.',
        variant: 'destructive',
      });
      return;
    }

    // TODO: replace with API call to POST /followups
    addFollowUp({
      contactId: formData.contactId,
      contactName: contact.name,
      date: new Date(formData.date),
      type: formData.type,
      status: 'Pending',
      notes: formData.notes,
    });
    
    toast({
      title: 'Follow-up added',
      description: 'The follow-up has been scheduled successfully.',
    });
    
    onOpenChange(false);
    setFormData({ contactId: '', date: '', type: 'Call', notes: '' });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add Follow-up</DialogTitle>
          <DialogDescription>
            Schedule a follow-up with a contact.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contact">Contact *</Label>
            <Select
              value={formData.contactId}
              onValueChange={(value) => setFormData({ ...formData, contactId: value })}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a contact" />
              </SelectTrigger>
              <SelectContent>
                {contacts.map((contact) => (
                  <SelectItem key={contact.id} value={contact.id}>
                    {contact.name} - {contact.position}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date & Time *</Label>
            <Input
              id="date"
              type="datetime-local"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Type *</Label>
            <Select
              value={formData.type}
              onValueChange={(value: 'Call' | 'Email' | 'Meeting') => 
                setFormData({ ...formData, type: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Call">Call</SelectItem>
                <SelectItem value="Email">Email</SelectItem>
                <SelectItem value="Meeting">Meeting</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add any notes about this follow-up..."
              rows={3}
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="button-scale">
              Add Follow-up
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
