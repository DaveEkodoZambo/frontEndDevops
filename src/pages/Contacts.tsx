import { useState } from "react";
import { useCRM } from "@/contexts/CRMContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Trash2, Users, Pencil } from "lucide-react";

import AddContactModal from "@/components/modals/AddContactModal";
import { EditContactModal } from "@/components/modals/EditContactModal";
import { toast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const Contacts = () => {
  const { contacts, clients, deleteContact } = useCRM();
  const [search, setSearch] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingContact, setEditingContact] = useState<number | null>(null);
  const [deletingContact, setDeletingContact] = useState<number | null>(null);

  const filteredContacts = contacts.filter(
    (c) =>
      c.nom.toLowerCase().includes(search.toLowerCase()) ||
      c.prenom.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.poste?.toLowerCase() || "").includes(search.toLowerCase())
  );

  const getClientName = (clientId?: number) => {
    const client = clients.find((c) => c.id === clientId);
    return client ? client.nom : "Aucun";
  };

  const handleDelete = async () => {
    if (deletingContact) {
      await deleteContact(deletingContact);
      toast({
        title: "Contact supprimé",
        description: "Le contact a été supprimé avec succès.",
      });
      setDeletingContact(null);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Contacts</h1>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="mr-2 h-4 w-4" /> Ajouter un contact
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tous les contacts ({contacts.length})</CardTitle>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                className="pl-10"
                placeholder="Rechercher un contact..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </CardHeader>

          <CardContent>
            {filteredContacts.length === 0 ? (
              <div className="text-center py-10">
                <Users className="h-10 w-10 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground mt-3">
                  Aucun contact trouvé.
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Prénom</TableHead>
                    <TableHead>Poste</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Téléphone</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContacts.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>{c.nom}</TableCell>
                      <TableCell>{c.prenom}</TableCell>
                      <TableCell>{c.poste || "-"}</TableCell>
                      <TableCell>{c.email}</TableCell>
                      <TableCell>{c.telephone}</TableCell>
                      
                      <TableCell className="text-right flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingContact(c.id)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeletingContact(c.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <AddContactModal open={showAddModal} onClose={() => setShowAddModal(false)} />
      {editingContact && (
        <EditContactModal
          contactId={editingContact}
          open={!!editingContact}
          onOpenChange={(open) => !open && setEditingContact(null)}
        />
      )}

      {/* Confirmation suppression */}
      {deletingContact && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md w-[400px]">
            <h2 className="text-xl font-semibold">Supprimer le contact</h2>
            <p>Êtes-vous sûr de vouloir supprimer ce contact ? Cette action est irréversible.</p>
            <div className="flex justify-end gap-2 mt-4">
              <Button variant="secondary" onClick={() => setDeletingContact(null)}>Annuler</Button>
              <Button variant="destructive" onClick={handleDelete}>Supprimer</Button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Contacts;
