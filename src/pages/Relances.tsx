import { useState } from "react";
import { useCRM } from "@/contexts/CRMContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Search, Repeat, Trash2, Edit2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import AddRelanceModal from "@/components/modals/AddRelanceModal";
import EditRelanceModal from "@/components/modals/EditRelanceModal";

const Relances = () => {
    const { relances, clients, deleteRelance } = useCRM();
    const [search, setSearch] = useState("");
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingRelanceId, setEditingRelanceId] = useState<number | null>(null);
    const [deletingRelance, setDeletingRelance] = useState<number | null>(null);

    const filteredRelances = relances.filter(
        (relance) =>
            relance.commentaire?.toLowerCase().includes(search.toLowerCase()) ||
            relance.moyen?.toLowerCase().includes(search.toLowerCase())
    );

    const getClientName = (clientId?: number) => {
        const client = clients.find((c) => c.id === clientId);
        return client ? client.nom : "Aucun";
    };

    const handleDelete = async () => {
        if (deletingRelance) {
            await deleteRelance(deletingRelance);
            toast({
                title: "Relance supprimée",
                description: "La relance a été supprimée avec succès.",
            });
            setDeletingRelance(null);
        }
    };

    return (
        <AppLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Relances</h1>
                        <p className="text-muted-foreground mt-1">Gérez vos relances client</p>
                    </div>
                    <Button onClick={() => setShowAddModal(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Ajouter une relance
                    </Button>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Toutes les relances ({relances.length})</CardTitle>
                        <div className="relative mt-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Rechercher une relance..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </CardHeader>

                    <CardContent>
                        {filteredRelances.length === 0 ? (
                            <div className="text-center py-10">
                                <Repeat className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                                <p className="text-muted-foreground">
                                    {search ? "Aucune relance trouvée." : "Aucune relance pour le moment. Ajoutez votre première relance !"}
                                </p>
                            </div>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Commentaire</TableHead>
                                        <TableHead>Moyen</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredRelances.map((relance) => (
                                        <TableRow key={relance.id} className="hover:bg-accent/50">
                                            
                                            <TableCell>{relance.commentaire}</TableCell>
                                            <TableCell>{relance.moyen}</TableCell>
                                            <TableCell>
                                                {relance.dateRelance ? new Date(relance.dateRelance).toLocaleDateString() : "-"}
                                            </TableCell>
                                            <TableCell className="text-right flex justify-end gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setEditingRelanceId(relance.id)}
                                                >
                                                    <Edit2 className="h-4 w-4 text-primary" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setDeletingRelance(relance.id)}
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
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
            <AddRelanceModal open={showAddModal} onClose={() => setShowAddModal(false)} />
            {editingRelanceId && (
                <EditRelanceModal
                    relanceId={editingRelanceId}
                    open={!!editingRelanceId}
                    onOpenChange={(open) => !open && setEditingRelanceId(null)}
                />
            )}

            {/* Confirmation suppression */}
            {deletingRelance && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg space-y-4 w-[400px]">
                        <h2 className="text-lg font-semibold">Supprimer la relance</h2>
                        <p>Êtes-vous sûr de vouloir supprimer cette relance ? Cette action est irréversible.</p>
                        <div className="flex justify-end gap-2">
                            <Button variant="secondary" onClick={() => setDeletingRelance(null)}>Annuler</Button>
                            <Button variant="destructive" onClick={handleDelete}>Supprimer</Button>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
};

export default Relances;
