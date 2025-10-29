import React, { createContext, useContext, useState, ReactNode } from 'react';

// Type definitions
export interface Contact {
  id: string;
  name: string;
  position: string;
  email: string;
  phone: string;
  company?: string;
  associatedClientId?: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  contactName?: string;
  createdAt: Date;
}

export interface FollowUp {
  id: string;
  contactId: string;
  contactName: string;
  date: Date;
  type: 'Call' | 'Email' | 'Meeting';
  status: 'Pending' | 'Done';
  notes: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface CRMContextType {
  user: User | null;
  contacts: Contact[];
  clients: Client[];
  followUps: FollowUp[];
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addContact: (contact: Omit<Contact, 'id'>) => void;
  updateContact: (id: string, contact: Partial<Contact>) => void;
  deleteContact: (id: string) => void;
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  promoteContactToClient: (contactId: string, clientName: string) => void;
  addFollowUp: (followUp: Omit<FollowUp, 'id'>) => void;
  updateFollowUp: (id: string, followUp: Partial<FollowUp>) => void;
  deleteFollowUp: (id: string) => void;
  updateProfile: (user: Partial<User>) => void;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

// Mock initial data - TODO: replace with API calls
const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    position: 'Marketing Director',
    email: 'sarah.j@techcorp.com',
    phone: '+1 (555) 123-4567',
    company: 'TechCorp Solutions',
  },
  {
    id: '2',
    name: 'Michael Chen',
    position: 'VP of Sales',
    email: 'mchen@innovate.io',
    phone: '+1 (555) 234-5678',
    company: 'Innovate Inc',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    position: 'Product Manager',
    email: 'emily.r@cloudbase.com',
    phone: '+1 (555) 345-6789',
    company: 'CloudBase Systems',
  },
  {
    id: '4',
    name: 'David Park',
    position: 'CTO',
    email: 'dpark@startupco.com',
    phone: '+1 (555) 456-7890',
    company: 'StartupCo',
  },
];

const initialClients: Client[] = [
  {
    id: 'c1',
    name: 'GlobalTech Partners',
    company: 'GlobalTech Partners',
    email: 'contact@globaltech.com',
    phone: '+1 (555) 987-6543',
    contactName: 'James Wilson',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'c2',
    name: 'Enterprise Solutions Ltd',
    company: 'Enterprise Solutions Ltd',
    email: 'info@enterprisesol.com',
    phone: '+1 (555) 876-5432',
    contactName: 'Lisa Anderson',
    createdAt: new Date('2024-02-20'),
  },
];

const initialFollowUps: FollowUp[] = [
  {
    id: 'f1',
    contactId: '1',
    contactName: 'Sarah Johnson',
    date: new Date('2024-11-01'),
    type: 'Call',
    status: 'Pending',
    notes: 'Discuss Q4 marketing strategy',
  },
  {
    id: 'f2',
    contactId: '2',
    contactName: 'Michael Chen',
    date: new Date('2024-10-28'),
    type: 'Meeting',
    status: 'Done',
    notes: 'Product demo completed successfully',
  },
];

export const CRMProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [followUps, setFollowUps] = useState<FollowUp[]>(initialFollowUps);

  // TODO: replace with API call to POST /auth/login
  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (email && password) {
      setUser({
        id: 'user1',
        name: 'John Doe',
        email: email,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      });
      return true;
    }
    return false;
  };

  // TODO: replace with API call to POST /auth/signup
  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (name && email && password) {
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  // TODO: replace with API call to POST /contacts
  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact = { ...contact, id: Date.now().toString() };
    setContacts(prev => [...prev, newContact]);
  };

  // TODO: replace with API call to PUT /contacts/:id
  const updateContact = (id: string, contact: Partial<Contact>) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, ...contact } : c));
  };

  // TODO: replace with API call to DELETE /contacts/:id
  const deleteContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    // Also delete associated follow-ups
    setFollowUps(prev => prev.filter(f => f.contactId !== id));
  };

  // TODO: replace with API call to POST /clients
  const addClient = (client: Omit<Client, 'id' | 'createdAt'>) => {
    const newClient = { ...client, id: Date.now().toString(), createdAt: new Date() };
    setClients(prev => [...prev, newClient]);
  };

  // TODO: replace with API call to PUT /clients/:id
  const updateClient = (id: string, client: Partial<Client>) => {
    setClients(prev => prev.map(c => c.id === id ? { ...c, ...client } : c));
  };

  // TODO: replace with API call to DELETE /clients/:id
  const deleteClient = (id: string) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  // TODO: replace with API call to POST /clients/promote
  const promoteContactToClient = (contactId: string, clientName: string) => {
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;

    // Create new client from contact
    const newClient: Client = {
      id: Date.now().toString(),
      name: clientName,
      company: clientName,
      email: contact.email,
      phone: contact.phone,
      contactName: contact.name,
      createdAt: new Date(),
    };

    setClients(prev => [...prev, newClient]);
    
    // Remove contact or mark as converted
    setContacts(prev => prev.filter(c => c.id !== contactId));
  };

  // TODO: replace with API call to POST /followups
  const addFollowUp = (followUp: Omit<FollowUp, 'id'>) => {
    const newFollowUp = { ...followUp, id: Date.now().toString() };
    setFollowUps(prev => [...prev, newFollowUp]);
  };

  // TODO: replace with API call to PUT /followups/:id
  const updateFollowUp = (id: string, followUp: Partial<FollowUp>) => {
    setFollowUps(prev => prev.map(f => f.id === id ? { ...f, ...followUp } : f));
  };

  // TODO: replace with API call to DELETE /followups/:id
  const deleteFollowUp = (id: string) => {
    setFollowUps(prev => prev.filter(f => f.id !== id));
  };

  // TODO: replace with API call to PUT /users/profile
  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <CRMContext.Provider
      value={{
        user,
        contacts,
        clients,
        followUps,
        login,
        signup,
        logout,
        addContact,
        updateContact,
        deleteContact,
        addClient,
        updateClient,
        deleteClient,
        promoteContactToClient,
        addFollowUp,
        updateFollowUp,
        deleteFollowUp,
        updateProfile,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (context === undefined) {
    throw new Error('useCRM must be used within a CRMProvider');
  }
  return context;
};
