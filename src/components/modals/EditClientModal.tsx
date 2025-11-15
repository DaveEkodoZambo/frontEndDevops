import { useState } from "react";
import { useCRM } from "@/contexts/CRMContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EditClientModal = ({ client, onClose }: any) => {
  const { updateClient } = useCRM();

  const [nom, setNom] = useState(client.nom);
  const [email, setEmail] = useState(client.email);
  const [telephone, setTelephone] = useState(client.telephone);
  const [secteur, setSecteur] = useState(client.secteur);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateClient(client.id, {
      nom,
      email,
      telephone,
      secteur,
    });

    onClose();
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Modifier le client</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" />
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <Input value={telephone} onChange={(e) => setTelephone(e.target.value)} placeholder="Téléphone" />
          <Input value={secteur} onChange={(e) => setSecteur(e.target.value)} placeholder="Secteur" />

          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={onClose}>Annuler</Button>
            <Button type="submit">Enregistrer</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditClientModal;
