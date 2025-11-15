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
import { Button } from "@/components/ui/button";
import { useCRM } from "@/contexts/CRMContext";

interface AddContactModalProps {
  open: boolean;
  onClose: () => void;
}

const AddContactModal: React.FC<AddContactModalProps> = ({ open, onClose }) => {
  const { addContact, clients } = useCRM();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [poste, setPoste] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<number>(0);

  useEffect(() => {
    if (clients.length > 0 && selectedClientId === 0) {
      setSelectedClientId(clients[0].id);
    }
  }, [clients]);

  const handleSubmit = async () => {
    if (!nom || !prenom || !telephone || !email || !selectedClientId) {
      alert("Veuillez remplir tous les champs obligatoires et sélectionner un client.");
      return;
    }

    try {
      await addContact({
        nom,
        prenom,
        poste,
        telephone,
        email,
        clientId: selectedClientId,
      });

      onClose();
      setNom("");
      setPrenom("");
      setPoste("");
      setTelephone("");
      setEmail("");
    } catch (err: any) {
      alert("Erreur lors de l'ajout du contact: " + err.message);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter un contact</DialogTitle>
          <DialogDescription>
            Remplissez les informations pour créer un nouveau contact.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-4">
          <Input placeholder="Nom" value={nom} onChange={(e) => setNom(e.target.value)} />
          <Input placeholder="Prénom" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
          <Input placeholder="Poste / Fonction" value={poste} onChange={(e) => setPoste(e.target.value)} />
          <Input placeholder="Téléphone" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
          <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />

          <div className="flex flex-col">
            <label htmlFor="clientSelect" className="mb-1 font-medium">
              Client associé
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
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Ajouter</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddContactModal;
