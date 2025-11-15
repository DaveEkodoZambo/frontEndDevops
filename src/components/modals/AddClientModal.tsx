import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCRM } from "@/contexts/CRMContext";

interface AddClientModalProps {
  open: boolean;
  onClose: () => void;
}

const AddClientModal: React.FC<AddClientModalProps> = ({ open, onClose }) => {
  const { addClient } = useCRM();

  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [secteur, setSecteur] = useState("");

  const handleSubmit = async () => {
    if (!nom || !email || !telephone) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    await addClient({
      nom,
      email,
      telephone,
      secteur,
    });

    setNom("");
    setEmail("");
    setTelephone("");
    setSecteur("");

    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter un client</DialogTitle>
          <DialogDescription>
            Remplissez les informations pour ajouter un nouveau client.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          <Input placeholder="Nom du client" value={nom} onChange={(e) => setNom(e.target.value)} />
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
          <Input placeholder="Secteur" value={secteur} onChange={(e) => setSecteur(e.target.value)} />
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Ajouter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddClientModal;
