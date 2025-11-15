import { useState } from "react";
import { useCRM } from "@/contexts/CRMContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Pencil, Trash2, Users } from "lucide-react";

import AddClientModal from "@/components/modals/AddClientModal";
import EditClientModal from "@/components/modals/EditClientModal";

const Clients = () => {
  const { clients, deleteClient } = useCRM();

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editClient, setEditClient] = useState<any | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const filtered = clients.filter(
    (c) =>
      c.nom.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.telephone.includes(search)
  );

  return (
    <AppLayout>
      <div className="space-y-6">

        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Clients</h1>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tous les clients ({clients.length})</CardTitle>

            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                className="pl-10"
                placeholder="Rechercher (nom, email, téléphone)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </CardHeader>

          <CardContent>
            {filtered.length === 0 ? (
              <div className="text-center py-10">
                <Users className="h-10 w-10 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground mt-3">
                  Aucun client trouvé.
                </p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Téléphone</TableHead>
                    <TableHead>Secteur</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filtered.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>{client.nom}</TableCell>
                      <TableCell>{client.email}</TableCell>
                      <TableCell>{client.telephone}</TableCell>
                      <TableCell>{client.secteur}</TableCell>
                      <TableCell>
                        {new Date(client.dateCreation).toLocaleDateString()}
                      </TableCell>

                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setEditClient(client)}>
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button variant="ghost" size="sm" onClick={() => setDeleteId(client.id)}>
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Add */}
      <AddClientModal open={showAdd} onClose={() => setShowAdd(false)} />

      {/* Edit */}
      {editClient && (
        <EditClientModal client={editClient} onClose={() => setEditClient(null)} />
      )}

      {/* Delete */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-md space-y-4 w-[400px]">
            <h2 className="text-xl font-semibold">Supprimer le client</h2>
            <p>Êtes-vous sûr de vouloir supprimer ce client ?</p>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDeleteId(null)}>
                Annuler
              </Button>
              <Button variant="destructive" onClick={() => deleteClient(deleteId).then(() => setDeleteId(null))}>
                Supprimer
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};

export default Clients;
