import { useState } from 'react';
import { Users, FileText, FileSpreadsheet, Download, Plus, Loader2, AlertCircle, X, Trash2, Pencil } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  birthdate: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export default function UsersDashboard() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [newUser, setNewUser] = useState({ name: '', email: '', phone: '', birthdate: '', address: '' });

  // Esegue la chiamata GET all'API di Spring Boot che hai appena creato
  const { data: users, isLoading, isError } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE_URL}/api/users`);
      if (!res.ok) throw new Error('Errore durante il recupero dei dati');
      return res.json();
    }
  });

  // Esegue la chiamata POST all'API e aggiorna la tabella in automatico
  const mutation = useMutation({
    mutationFn: async (user: Omit<User, 'id'>) => {
      const res = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      if (!res.ok) throw new Error('Errore durante la creazione dell\'utente');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      closeModal();
    }
  });

  // Chiamata PUT all'API per modificare un utente
  const updateMutation = useMutation({
    mutationFn: async (user: User) => {
      const res = await fetch(`${API_BASE_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      if (!res.ok) throw new Error('Errore durante la modifica dell\'utente');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      closeModal();
    }
  });

  // Chiamata DELETE all'API
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`${API_BASE_URL}/api/users/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Errore durante l\'eliminazione dell\'utente');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    }
  });

  const openAddModal = () => {
    setEditingUserId(null);
    setNewUser({ name: '', email: '', phone: '', birthdate: '', address: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setEditingUserId(user.id);
    setNewUser({ name: user.name || '', email: user.email || '', phone: user.phone || '', birthdate: user.birthdate || '', address: user.address || '' });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingUserId(null);
    setNewUser({ name: '', email: '', phone: '', birthdate: '', address: '' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUserId) {
      updateMutation.mutate({ ...newUser, id: editingUserId } as User);
    } else {
      mutation.mutate(newUser);
    }
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Sei sicuro di voler eliminare questo utente? Questa operazione è irreversibile.')) {
      deleteMutation.mutate(id);
    }
  };

  const handleDownloadCSV = () => {
    if (!users || users.length === 0) {
      alert('Nessun dato disponibile per l\'esportazione.');
      return;
    }

    // Definiamo le intestazioni delle colonne
    const headers = ['ID', 'Nome', 'Email', 'Telefono', 'Data Nascita', 'Indirizzo'];
    
    // Mappiamo i dati degli utenti in righe CSV. 
    // Usiamo le virgolette per i campi testuali in modo da evitare problemi con eventuali virgole interne (es. nell'indirizzo).
    const rows = users.map(user => [
      user.id,
      `"${user.name || ''}"`,
      `"${user.email || ''}"`,
      `"${user.phone || ''}"`,
      `"${user.birthdate || ''}"`,
      `"${user.address || ''}"`
    ].join(','));

    // Uniamo intestazioni e righe con dei ritorni a capo
    const csvContent = [headers.join(','), ...rows].join('\n');
    
    // Creiamo il file temporaneo in memoria (Blob) e lo scarichiamo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'utenti_export.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadPDF = () => {
    if (!users || users.length === 0) {
      alert('Nessun dato disponibile per l\'esportazione.');
      return;
    }

    const doc = new jsPDF();
    
    // Titolo del documento
    doc.setFontSize(18);
    doc.text('Elenco Utenti PNRR', 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text('Generato automaticamente dal portale di gestione.', 14, 30);

    // Generazione della tabella
    autoTable(doc, {
      startY: 36,
      head: [['ID', 'Nome', 'Email', 'Telefono', 'Data Nascita', 'Indirizzo']],
      body: users.map(u => [u.id, u.name, u.email, u.phone, u.birthdate, u.address]),
    });

    doc.save('utenti_export.pdf');
  };

  return (
    <div className="bg-surface rounded-2xl shadow-sm border border-outline-variant/30 p-6 flex flex-col min-h-[400px]">
      
      {/* Header e Pulsanti */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary-container rounded-lg">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-headline font-bold text-on-surface">Pannello Utenti</h3>
            <p className="text-on-surface-variant text-sm">Gestione accessi e anagrafiche del portale</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={handleDownloadPDF} className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface rounded-lg font-bold border border-outline-variant/30 hover:bg-surface-variant transition-colors text-sm">
            <FileText className="w-4 h-4 text-red-500" /> PDF
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface rounded-lg font-bold border border-outline-variant/30 hover:bg-surface-variant transition-colors text-sm">
            <FileSpreadsheet className="w-4 h-4 text-green-600" /> Excel
          </button>
          <button onClick={handleDownloadCSV} className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface rounded-lg font-bold border border-outline-variant/30 hover:bg-surface-variant transition-colors text-sm">
            <Download className="w-4 h-4 text-blue-500" /> CSV
          </button>
          <button onClick={openAddModal} className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg font-bold shadow-md hover:bg-primary/90 transition-colors text-sm ml-2">
            <Plus className="w-4 h-4" /> Nuovo Utente
          </button>
        </div>
      </div>

      {/* Stati di Caricamento o Errore */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center flex-1 py-12 text-primary">
          <Loader2 className="w-10 h-10 animate-spin mb-4" />
          <p className="font-semibold tracking-wide">Caricamento utenti in corso...</p>
        </div>
      )}

      {isError && (
        <div className="flex flex-col items-center justify-center flex-1 py-12 text-error">
          <AlertCircle className="w-10 h-10 mb-4" />
          <p className="font-semibold tracking-wide">Impossibile recuperare i dati dal server.</p>
        </div>
      )}

      {/* Tabella Dati */}
      {users && !isLoading && !isError && (
        <div className="overflow-x-auto rounded-xl border border-outline-variant/30">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high text-on-surface">
                <th className="p-4 font-semibold text-sm">ID</th>
                <th className="p-4 font-semibold text-sm">Nome e Cognome</th>
                <th className="p-4 font-semibold text-sm">Email</th>
                <th className="p-4 font-semibold text-sm">Telefono</th>
                <th className="p-4 font-semibold text-sm">Data Nascita</th>
                <th className="p-4 font-semibold text-sm">Indirizzo</th>
                <th className="p-4 font-semibold text-sm text-right">Azioni</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-t border-outline-variant/30 hover:bg-surface-variant/50 transition-colors text-on-surface">
                  <td className="p-4 text-sm font-medium">#{user.id}</td>
                  <td className="p-4 text-sm font-bold">{user.name}</td>
                  <td className="p-4 text-sm">{user.email}</td>
                  <td className="p-4 text-sm text-on-surface-variant">{user.phone}</td>
                  <td className="p-4 text-sm">{user.birthdate}</td>
                  <td className="p-4 text-sm text-on-surface-variant truncate max-w-[200px]" title={user.address}>{user.address}</td>
                  <td className="p-4 text-sm text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEditModal(user)} className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Modifica">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors" title="Elimina">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modale Nuovo Utente */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-2xl shadow-xl border border-outline-variant/30 p-6 w-full max-w-md animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-headline font-bold text-on-surface">{editingUserId ? 'Modifica Utente' : 'Aggiungi Utente'}</h3>
              <button onClick={closeModal} className="p-1 rounded-md hover:bg-surface-variant text-on-surface-variant transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Nome e Cognome</label>
                <input required type="text" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Email</label>
                <input required type="email" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Telefono</label>
                <input type="tel" value={newUser.phone} onChange={e => setNewUser({...newUser, phone: e.target.value})} className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Data di Nascita</label>
                <input type="date" value={newUser.birthdate} onChange={e => setNewUser({...newUser, birthdate: e.target.value})} className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Indirizzo</label>
                <input type="text" value={newUser.address} onChange={e => setNewUser({...newUser, address: e.target.value})} className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-colors" />
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={closeModal} className="flex-1 px-4 py-2 rounded-xl font-bold text-on-surface border border-outline-variant/30 hover:bg-surface-variant transition-colors">Annulla</button>
                <button type="submit" disabled={mutation.isPending || updateMutation.isPending} className="flex-1 px-4 py-2 bg-primary text-on-primary rounded-xl font-bold shadow-md hover:bg-primary/90 transition-colors disabled:opacity-50 flex justify-center items-center">
                  {(mutation.isPending || updateMutation.isPending) ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Salva Utente'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}