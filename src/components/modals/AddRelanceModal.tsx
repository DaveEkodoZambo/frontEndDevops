import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCRM } from "@/contexts/CRMContext";

interface AddRelanceModalProps {
    open: boolean;
    onClose: () => void;
}

const AddRelanceModal: React.FC<AddRelanceModalProps> = ({ open, onClose }) => {
    const { addRelance, clients } = useCRM();

    const [selectedClientId, setSelectedClientId] = useState<number>(0);
    const [dateRelance, setDateRelance] = useState("");
    const [moyen, setMoyen] = useState("");
    const [commentaire, setCommentaire] = useState("");
    const [statut, setStatut] = useState("");

    useEffect(() => {
        if (clients.length > 0 && selectedClientId === 0) {
            setSelectedClientId(clients[0].id);
        }
    }, [clients]);

    const handleSubmit = async () => {
        if (!selectedClientId || !dateRelance || !moyen || !statut) {
            alert("Veuillez remplir tous les champs obligatoires et sélectionner un client.");
            return;
        }

        try {
            await addRelance({
                clientId: selectedClientId,
                dateRelance,
                moyen,
                commentaire,
                statut,
            });

            onClose();
            setDateRelance("");
            setMoyen("");
            setCommentaire("");
            setStatut("");
            setSelectedClientId(clients.length > 0 ? clients[0].id : 0);
        } catch (err: any) {
            alert("Erreur lors de l'ajout de la relance: " + err.message);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Ajouter une relance</DialogTitle>
                    <DialogDescription>
                        Remplissez les informations pour créer une nouvelle relance.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 mt-4">
                    <div className="flex flex-col">
                        <label htmlFor="clientSelect" className="mb-1 font-medium">
                            Client
                        </label>
                        <select
                            id="clientSelect"
                            value={selectedClientId}
                            onChange={(e) => setSelectedClientId(Number(e.target.value))}
                            className="border rounded p-2"
                        >
                            {clients.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.nom}
                                </option>
                            ))}
                        </select>
                    </div>

                    <Input
                        type="date"
                        value={dateRelance}
                        onChange={(e) => setDateRelance(e.target.value)}
                        placeholder="Date de relance"
                    />
                    <Input
                        placeholder="Moyen de relance (Email, Téléphone, WhatsApp...)"
                        value={moyen}
                        onChange={(e) => setMoyen(e.target.value)}
                    />
                    <Textarea
                        placeholder="Commentaire"
                        value={commentaire}
                        onChange={(e) => setCommentaire(e.target.value)}
                    />
                    <Input
                        placeholder="Statut (En attente, Terminé, etc.)"
                        value={statut}
                        onChange={(e) => setStatut(e.target.value)}
                    />
                </div>

                <DialogFooter>
                    <Button onClick={handleSubmit}>Ajouter</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AddRelanceModal;
