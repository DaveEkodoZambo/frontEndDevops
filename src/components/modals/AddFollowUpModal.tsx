import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useCRM } from "@/contexts/CRMContext";

interface AddRelanceModalProps {
  open: boolean;
  onClose: () => void;
  clientId: number;
}

const AddRelanceModal: React.FC<AddRelanceModalProps> = ({ open, onClose, clientId }) => {
  const { addRelance } = useCRM();
  const [dateRelance, setDateRelance] = useState("");
  const [moyen, setMoyen] = useState("");
  const [commentaire, setCommentaire] = useState("");
  const [statut, setStatut] = useState("");

  const handleSubmit = async () => {
    if (!dateRelance || !moyen || !statut) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    await addRelance({
      clientId,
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
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter une relance</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          <Input
            type="date"
            value={dateRelance}
            onChange={(e) => setDateRelance(e.target.value)}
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
