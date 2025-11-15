import { useState, useEffect } from "react";
import { useCRM } from "@/contexts/CRMContext";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface EditRelanceModalProps {
    relanceId: number;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const EditRelanceModal = ({ relanceId, open, onOpenChange }: EditRelanceModalProps) => {
    const { relances, clients, updateRelance } = useCRM();
    const relance = relances.find(r => r.id === relanceId);

    const [formData, setFormData] = useState({
        clientId: 0,
        dateRelance: "",
        moyen: "",
        commentaire: "",
        statut: "",
    });

    useEffect(() => {
        if (relance) {
            setFormData({
                clientId: relance.clientId || 0,
                dateRelance: relance.dateRelance ? new Date(relance.dateRelance).toISOString().slice(0, 10) : "",
                moyen: relance.moyen || "",
                commentaire: relance.commentaire || "",
                statut: relance.statut || "",
            });
        }
    }, [relance]);

    if (!relance) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        await updateRelance(relanceId, {
            clientId: formData.clientId,
            dateRelance: formData.dateRelance,
            moyen: formData.moyen,
            commentaire: formData.commentaire,
            statut: formData.statut,
        });

        toast({
            title: "Relance mise à jour",
            description: "La relance a été mise à jour avec succès.",
        });

        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Modifier la relance</DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 mt-2">
                    <div className="space-y-2">
                        <Label htmlFor="client">Client associé</Label>
                        <Select
                            value={formData.clientId.toString()}
                            onValueChange={(val) => setFormData({ ...formData, clientId: parseInt(val) })}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Sélectionner un client" />
                            </SelectTrigger>
                            <SelectContent>
                                {clients.map((client) => (
                                    <SelectItem key={client.id} value={client.id.toString()}>
                                        {client.nom}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="dateRelance">Date de relance *</Label>
                        <Input
                            id="dateRelance"
                            type="date"
                            value={formData.dateRelance}
                            onChange={(e) => setFormData({ ...formData, dateRelance: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="moyen">Moyen *</Label>
                        <Input
                            id="moyen"
                            value={formData.moyen}
                            onChange={(e) => setFormData({ ...formData, moyen: e.target.value })}
                            required
                            placeholder="Email, Téléphone, WhatsApp..."
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="commentaire">Commentaire</Label>
                        <Textarea
                            id="commentaire"
                            value={formData.commentaire}
                            onChange={(e) => setFormData({ ...formData, commentaire: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="statut">Statut *</Label>
                        <Input
                            id="statut"
                            value={formData.statut}
                            onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                            required
                            placeholder="En attente, Terminé, etc."
                        />
                    </div>

                    <DialogFooter className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Annuler
                        </Button>
                        <Button type="submit">Mettre à jour</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default EditRelanceModal;
