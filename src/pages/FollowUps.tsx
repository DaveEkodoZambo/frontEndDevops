import { useState } from 'react';
import { useCRM } from '@/contexts/CRMContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Plus, CheckCircle, Clock } from 'lucide-react';
import { AddFollowUpModal } from '@/components/modals/AddFollowUpModal';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';

const FollowUps = () => {
  const { followUps, updateFollowUp, contacts, clients } = useCRM();
  const [showAddModal, setShowAddModal] = useState(false);

  const handleMarkDone = (id: string) => {
    updateFollowUp(id, { status: 'Done' });
    toast({
      title: 'Follow-up marked as done',
      description: 'The follow-up has been completed.',
    });
  };

  const pendingFollowUps = followUps.filter(f => f.status === 'Pending');
  const completedFollowUps = followUps.filter(f => f.status === 'Done');

  const getClientForContact = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (contact?.associatedClientId) {
      return clients.find(cl => cl.id === contact.associatedClientId);
    }
    return null;
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Follow-ups</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage your follow-up activities
            </p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="button-scale">
            <Plus className="h-4 w-4 mr-2" />
            Add Follow-up
          </Button>
        </div>

        {/* Pending Follow-ups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-warning" />
              Pending ({pendingFollowUps.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pendingFollowUps.length === 0 ? (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  No pending follow-ups. Great job staying on top of things!
                </p>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contact</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pendingFollowUps.map((followUp) => {
                      const client = getClientForContact(followUp.contactId);
                      return (
                        <TableRow key={followUp.id} className="hover:bg-accent/50">
                          <TableCell className="font-medium">{followUp.contactName}</TableCell>
                          <TableCell>
                            {client ? (
                              <Badge variant="secondary">{client.name}</Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">-</span>
                            )}
                          </TableCell>
                          <TableCell>{format(new Date(followUp.date), 'MMM dd, yyyy h:mm a')}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{followUp.type}</Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{followUp.notes}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              onClick={() => handleMarkDone(followUp.id)}
                              className="button-scale"
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Mark Done
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Completed Follow-ups */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-success" />
              Completed ({completedFollowUps.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {completedFollowUps.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">
                  No completed follow-ups yet.
                </p>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Contact</TableHead>
                      <TableHead>Client</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedFollowUps.map((followUp) => {
                      const client = getClientForContact(followUp.contactId);
                      return (
                        <TableRow key={followUp.id} className="opacity-60">
                          <TableCell className="font-medium">{followUp.contactName}</TableCell>
                          <TableCell>
                            {client ? (
                              <Badge variant="secondary">{client.name}</Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">-</span>
                            )}
                          </TableCell>
                          <TableCell>{format(new Date(followUp.date), 'MMM dd, yyyy h:mm a')}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{followUp.type}</Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{followUp.notes}</TableCell>
                          <TableCell>
                            <Badge className="bg-success">{followUp.status}</Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AddFollowUpModal open={showAddModal} onOpenChange={setShowAddModal} />
    </AppLayout>
  );
};

export default FollowUps;
