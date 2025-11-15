import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

// ============================
// Interfaces backend
// ============================
export interface Contact {
  id: number;
  nom: string;
  prenom: string;
  poste: string;
  telephone: string;
  email: string;
  clientId: number;
}

export interface Client {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  secteur: string;
  dateCreation: string;
}

export interface Relance {
  id: number;
  clientId: number;
  dateRelance: string;
  moyen: string;
  commentaire: string;
  statut: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// ============================
// Type du contexte
// ============================
interface CRMContextType {
  user: User | null;
  clients: Client[];
  contacts: Contact[];
  relances: Relance[];

  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  addClient: (data: Omit<Client, "id" | "dateCreation">) => Promise<void>;
  updateClient: (id: number, data: Partial<Client>) => Promise<void>;
  deleteClient: (id: number) => Promise<void>;

  addContact: (data: Omit<Contact, "id"> & { clientId: number }) => Promise<void>;
  updateContact: (id: number, data: Partial<Contact>) => Promise<void>;
  deleteContact: (id: number) => Promise<void>;

  addRelance: (data: Omit<Relance, "id"> & { clientId: number }) => Promise<void>;
  updateRelance: (id: number, data: Partial<Relance>) => Promise<void>;
  deleteRelance: (id: number) => Promise<void>;
}

const CRMContext = createContext<CRMContextType | undefined>(undefined);

// ============================
// API backend
// ============================
const API_BASE = "http://192.168.1.72:8080/api";

export const CRMProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

  const [clients, setClients] = useState<Client[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [relances, setRelances] = useState<Relance[]>([]);

  // ============================
  // Headers JWT
  // ============================
  const getAuthHeaders = () =>
    token
      ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }
      : { "Content-Type": "application/json" };

  const safeJson = async (res: Response) => {
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Erreur API (${res.status}): ${text}`);
    }
    return res.json();
  };

  // ============================
  // LOGIN
  // ============================
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE.replace("/api", "")}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      if (!res.ok) return false;
      const data = await res.json();
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser({ id: "0", name: email, email });
      await fetchAll();
      return true;
    } catch {
      return false;
    }
  };

  // ============================
  // LOGOUT
  // ============================
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setClients([]);
    setContacts([]);
    setRelances([]);
  };

  // ============================
  // FETCH
  // ============================
  const fetchClients = async () => {
    const res = await fetch(`${API_BASE}/clients`, { headers: getAuthHeaders() });
    setClients(await safeJson(res));
  };

  const fetchContacts = async () => {
    const res = await fetch(`${API_BASE}/contacts`, { headers: getAuthHeaders() });
    setContacts(await safeJson(res));
  };

  const fetchRelances = async () => {
    const res = await fetch(`${API_BASE}/relances`, { headers: getAuthHeaders() });
    setRelances(await safeJson(res));
  };

  const fetchAll = async () => {
    if (!token) return;
    await Promise.all([fetchClients(), fetchContacts(), fetchRelances()]);
  };

  useEffect(() => {
    if (token) {
      setUser({ id: "0", name: "User", email: "unknown" });
      fetchAll();
    }
  }, [token]);

  // ============================
  // CRUD CLIENTS
  // ============================
  const addClient = async (data: Omit<Client, "id" | "dateCreation">) => {
    const res = await fetch(`${API_BASE}/clients`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const newClient = await safeJson(res);
    setClients((prev) => [...prev, newClient]);
  };

  const updateClient = async (id: number, data: Partial<Client>) => {
    const res = await fetch(`${API_BASE}/clients/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const updated = await safeJson(res);
    setClients((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const deleteClient = async (id: number) => {
    const res = await fetch(`${API_BASE}/clients/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Erreur API (${res.status})`);
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  // ============================
  // CRUD CONTACTS
  // ============================
  const addContact = async (data: Omit<Contact, "id"> & { clientId: number }) => {
    const res = await fetch(`${API_BASE}/contacts?clientId=${data.clientId}`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const newContact = await safeJson(res);
    setContacts((prev) => [...prev, newContact]);
  };

  const updateContact = async (id: number, data: Partial<Contact>) => {
    const res = await fetch(`${API_BASE}/contacts/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const updated = await safeJson(res);
    setContacts((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const deleteContact = async (id: number) => {
    const res = await fetch(`${API_BASE}/contacts/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Erreur API (${res.status})`);
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // ============================
  // CRUD RELANCES
  // ============================
  const addRelance = async (data: Omit<Relance, "id"> & { clientId: number }) => {
    const res = await fetch(`${API_BASE}/relances?clientId=${data.clientId}`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const newRelance = await safeJson(res);
    setRelances((prev) => [...prev, newRelance]);
  };

  const updateRelance = async (id: number, data: Partial<Relance>) => {
    const res = await fetch(`${API_BASE}/relances/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    const updated = await safeJson(res);
    setRelances((prev) => prev.map((r) => (r.id === id ? updated : r)));
  };

  const deleteRelance = async (id: number) => {
    const res = await fetch(`${API_BASE}/relances/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    if (!res.ok) throw new Error(`Erreur API (${res.status})`);
    setRelances((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <CRMContext.Provider
      value={{
        user,
        clients,
        contacts,
        relances,
        login,
        logout,
        addClient,
        updateClient,
        deleteClient,
        addContact,
        updateContact,
        deleteContact,
        addRelance,
        updateRelance,
        deleteRelance,
      }}
    >
      {children}
    </CRMContext.Provider>
  );
};

export const useCRM = () => {
  const context = useContext(CRMContext);
  if (!context) throw new Error("useCRM must be used within CRMProvider");
  return context;
};
