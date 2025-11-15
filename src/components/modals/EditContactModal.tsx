import { useState, useEffect } from 'react';
import { useCRM } from '@/contexts/CRMContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

interface EditContactModalProps {
  contactId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditContactModal = ({ contactId, open, onOpenChange }: EditContactModalProps) => {
  const { contacts, updateContact, clients } = useCRM();
  const contact = contacts.find(c => c.id === contactId);
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    poste: '',
    email: '',
    telephone: '',
    clientId: 0,
  });

  useEffect(() => {
    if (contact) {
      setFormData({
        nom: contact.nom,
        prenom: contact.prenom,
        poste: contact.poste || '',
        email: contact.email,
        telephone: contact.telephone,
        clientId: contact.clientId || 0,
      });
    }
  }, [contact]);

  if (!contact) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateContact(contact.id, {
      nom: formData.nom,
      prenom: formData.prenom,
      poste: formData.poste,
      email: formData.email,
      telephone: formData.telephone,
      clientId: formData.clientId,
    });

    toast({
      title: 'Contact mis à jour',
      description: 'Le contact a été mis à jour avec succès.',
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Modifier le contact</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nom">Nom *</Label>
            <Input
              id="nom"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="prenom">Prénom *</Label>
            <Input
              id="prenom"
              value={formData.prenom}
              onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="poste">Poste / Fonction</Label>
            <Input
              id="poste"
              value={formData.poste}
              onChange={(e) => setFormData({ ...formData, poste: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="telephone">Téléphone *</Label>
            <Input
              id="telephone"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="client">Client associé</Label>
            <Select value={formData.clientId.toString()} onValueChange={(value) => setFormData({ ...formData, clientId: parseInt(value) })}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un client (optionnel)" />
              </SelectTrigger>
              <SelectContent>
                {clients.map(client => (
                  <SelectItem key={client.id} value={client.id.toString()}>
                    {client.nom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Annuler
            </Button>
            <Button type="submit">
              Mettre à jour
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
