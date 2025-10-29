import { useState } from 'react';
import { useCRM } from '@/contexts/CRMContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Pencil, Trash2, ArrowUpCircle, Contact as ContactIcon } from 'lucide-react';
import { AddContactModal } from '@/components/modals/AddContactModal';
import { EditContactModal } from '@/components/modals/EditContactModal';
import { PromoteContactModal } from '@/components/modals/PromoteContactModal';
import { DeleteConfirmModal } from '@/components/modals/DeleteConfirmModal';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

const Contacts = () => {
  const { contacts, deleteContact, clients } = useCRM();
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContact, setEditingContact] = useState<string | null>(null);
  const [promotingContact, setPromotingContact] = useState<string | null>(null);
  const [deletingContact, setDeletingContact] = useState<string | null>(null);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.email.toLowerCase().includes(search.toLowerCase()) ||
    contact.position.toLowerCase().includes(search.toLowerCase()) ||
    contact.company?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    if (deletingContact) {
      deleteContact(deletingContact);
      toast({
        title: 'Contact deleted',
        description: 'The contact has been removed successfully.',
      });
      setDeletingContact(null);
    }
  };

  const getAssociatedClient = (contactId: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (contact?.associatedClientId) {
      return clients.find(c => c.id === contact.associatedClientId);
    }
    return null;
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Contacts</h1>
            <p className="text-muted-foreground mt-1">
              Manage your contact network
            </p>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="button-scale">
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Contacts ({contacts.length})</CardTitle>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contacts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            {filteredContacts.length === 0 ? (
              <div className="text-center py-12">
                <ContactIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  {search ? 'No contacts found matching your search.' : 'No contacts yet. Add your first contact to get started!'}
                </p>
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Position</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Associated Client</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredContacts.map((contact) => {
                      const associatedClient = getAssociatedClient(contact.id);
                      return (
                        <TableRow key={contact.id} className="hover:bg-accent/50">
                          <TableCell className="font-medium">{contact.name}</TableCell>
                          <TableCell>{contact.position}</TableCell>
                          <TableCell>{contact.email}</TableCell>
                          <TableCell>{contact.phone}</TableCell>
                          <TableCell>
                            {associatedClient ? (
                              <Badge variant="secondary">{associatedClient.name}</Badge>
                            ) : (
                              <span className="text-muted-foreground text-sm">None</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setPromotingContact(contact.id)}
                                title="Promote to Client"
                              >
                                <ArrowUpCircle className="h-4 w-4 text-success" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setEditingContact(contact.id)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setDeletingContact(contact.id)}
                              >
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </div>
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

      <AddContactModal open={showAddModal} onOpenChange={setShowAddModal} />
      {editingContact && (
        <EditContactModal
          contactId={editingContact}
          open={!!editingContact}
          onOpenChange={(open) => !open && setEditingContact(null)}
        />
      )}
      {promotingContact && (
        <PromoteContactModal
          contactId={promotingContact}
          open={!!promotingContact}
          onOpenChange={(open) => !open && setPromotingContact(null)}
        />
      )}
      <DeleteConfirmModal
        open={!!deletingContact}
        onOpenChange={(open) => !open && setDeletingContact(null)}
        onConfirm={handleDelete}
        title="Delete Contact"
        description="Are you sure you want to delete this contact? This action cannot be undone."
      />
    </AppLayout>
  );
};

export default Contacts;
