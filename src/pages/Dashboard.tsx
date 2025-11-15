import { useState } from "react";
import { useCRM } from "@/contexts/CRMContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Contact, Bell, Plus } from "lucide-react";
import AddClientModal from "@/components/modals/AddClientModal";
import AddContactModal from "@/components/modals/AddContactModal";
import AddRelanceModal from "@/components/modals/AddRelanceModal";

const Dashboard = () => {
  const { clients, contacts, relances } = useCRM();

  const [showClientModal, setShowClientModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showRelanceModal, setShowRelanceModal] = useState(false);

  const [selectedClientId, setSelectedClientId] = useState<number | null>(null);

  // Statistiques principales dynamiques
  const pendingRelances = relances.filter((r) => r.statut === "En attente").length;

  const stats = [
    {
      title: "Total Clients",
      value: clients.length,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Total Contacts",
      value: contacts.length,
      icon: Contact,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Relances en attente",
      value: pendingRelances,
      icon: Bell,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* --- Header --- */}
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="text-muted-foreground mt-1">
            Voici un aperçu de vos données CRM.
          </p>
        </div>

        {/* --- Statistiques dynamiques --- */}
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.title} className="hover:shadow-md transition-all">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* --- Actions rapides --- */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <Button
              onClick={() => setShowClientModal(true)}
              className="h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Ajouter un client</span>
            </Button>
            <Button
              onClick={() => {
                if (clients.length === 0) return alert("Ajoutez d’abord un client.");
                // Sélection dynamique du premier client
                setSelectedClientId(clients[0].id);
                setShowContactModal(true);
              }}
              variant="secondary"
              className="h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Ajouter un contact</span>
            </Button>
            <Button
              onClick={() => {
                if (clients.length === 0) return alert("Ajoutez d’abord un client.");
                setSelectedClientId(clients[0].id);
                setShowRelanceModal(true);
              }}
              variant="outline"
              className="h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Ajouter une relance</span>
            </Button>
          </CardContent>
        </Card>

        {/* --- Clients récents dynamiques --- */}
        <Card>
          <CardHeader>
            <CardTitle>Clients récents</CardTitle>
          </CardHeader>
          <CardContent>
            {clients.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Aucun client pour le moment. Ajoutez-en un pour commencer.
              </p>
            ) : (
              <div className="space-y-3">
                {clients
                  .slice()
                  .sort((a, b) => new Date(b.dateCreation).getTime() - new Date(a.dateCreation).getTime())
                  .slice(0, 5)
                  .map((client) => (
                    <div
                      key={client.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/40 transition-all"
                    >
                      <div>
                        <p className="font-medium">{client.nom}</p>
                        <p className="text-sm text-muted-foreground">
                          Secteur : {client.secteur || "Non spécifié"}
                        </p>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(client.dateCreation).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* --- Modales dynamiques --- */}
      <AddClientModal open={showClientModal} onClose={() => setShowClientModal(false)} />
      <AddContactModal
        open={showContactModal}
        onClose={() => setShowContactModal(false)}
        clientId={selectedClientId ?? undefined}
      />
      <AddRelanceModal
        open={showRelanceModal}
        onClose={() => setShowRelanceModal(false)}
        clientId={selectedClientId ?? undefined}
      />
    </AppLayout>
  );
};

export default Dashboard;
