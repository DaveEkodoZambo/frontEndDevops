import { useState } from 'react';
import { useCRM } from '@/contexts/CRMContext';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Contact, Bell, Plus } from 'lucide-react';
import { AddClientModal } from '@/components/modals/AddClientModal';
import { AddContactModal } from '@/components/modals/AddContactModal';
import { AddFollowUpModal } from '@/components/modals/AddFollowUpModal';

const Dashboard = () => {
  const { clients, contacts, followUps } = useCRM();
  const [showClientModal, setShowClientModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);

  const pendingFollowUps = followUps.filter(f => f.status === 'Pending').length;

  const stats = [
    {
      title: 'Total Clients',
      value: clients.length,
      icon: Users,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Active Contacts',
      value: contacts.length,
      icon: Contact,
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'Pending Follow-ups',
      value: pendingFollowUps,
      icon: Bell,
      color: 'text-warning',
      bgColor: 'bg-warning/10',
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's your CRM overview.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.title} className="card-hover">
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

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <Button 
              onClick={() => setShowClientModal(true)}
              className="button-scale h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Add Client</span>
            </Button>
            <Button 
              onClick={() => setShowContactModal(true)}
              variant="secondary"
              className="button-scale h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Add Contact</span>
            </Button>
            <Button 
              onClick={() => setShowFollowUpModal(true)}
              variant="outline"
              className="button-scale h-auto py-6 flex-col gap-2"
            >
              <Plus className="h-6 w-6" />
              <span>Add Follow-up</span>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Clients</CardTitle>
          </CardHeader>
          <CardContent>
            {clients.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No clients yet. Add your first client to get started!
              </p>
            ) : (
              <div className="space-y-4">
                {clients.slice(0, 5).map((client) => (
                  <div key={client.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-smooth">
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <p className="text-sm text-muted-foreground">{client.email}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(client.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <AddClientModal open={showClientModal} onOpenChange={setShowClientModal} />
      <AddContactModal open={showContactModal} onOpenChange={setShowContactModal} />
      <AddFollowUpModal open={showFollowUpModal} onOpenChange={setShowFollowUpModal} />
    </AppLayout>
  );
};

export default Dashboard;
