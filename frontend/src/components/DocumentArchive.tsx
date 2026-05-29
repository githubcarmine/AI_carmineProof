import { FileText, Download, Eye, Upload, Calendar, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface DocumentItem {
  id: number;
  title: string;
  description: string;
  category: string;
  date: string;
  size: string;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const DocumentArchive = () => {
  const { data: documents = [] } = useQuery<DocumentItem[]>({
    queryKey: ['pnrr-documents'],
    queryFn: async () => {
      // In a real app, this would be a real endpoint. 
      // We return an empty array if the endpoint doesn't exist yet to avoid mocks.
      try {
        const response = await fetch(`${API_BASE_URL}/api/pnrr/documents`);
        if (!response.ok) return [];
        return response.json();
      } catch {
        return [];
      }
    },
  });

  return (
    <div className="space-y-12 animate-in fade-in duration-700 text-on-surface">
      {/* Featured Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-gradient-to-br from-primary/20 to-tertiary/10 rounded-3xl p-10 border border-primary/10 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10 space-y-6">
            <span className="bg-primary/20 text-primary px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-primary/20">In Primo Piano</span>
            <h3 className="text-3xl font-headline font-extrabold tracking-tight max-w-md leading-tight">Linee Guida per gli Enti Locali 2024-2026</h3>
            <p className="text-on-surface-variant font-medium text-lg leading-relaxed max-w-sm">Il vademecum completo per la gestione amministrativa e contabile dei fondi PNRR destinati ai comuni.</p>
            <button className="flex items-center gap-3 bg-primary text-on-primary px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-lg shadow-primary/20">
              Consulta Ora
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
        </div>

        <div className="bg-surface-container rounded-3xl p-10 border border-outline-variant/10 shadow-2xl flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6 text-tertiary">
            <CheckCircle2 className="w-10 h-10" />
            <h3 className="text-2xl font-headline font-extrabold tracking-tight">Compliance Checklist</h3>
          </div>
          <p className="text-on-surface-variant font-medium text-lg mb-8 leading-relaxed">Assicurati che il tuo progetto rispetti tutti i requisiti di audit della Commissione Europea.</p>
          <div className="flex items-center -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-surface bg-gradient-to-tr from-primary/40 to-tertiary/40"></div>
            ))}
            <span className="ml-6 text-xs font-bold text-on-surface-variant uppercase tracking-widest opacity-60">Ultimo aggiornamento: 2 ore fa</span>
          </div>
        </div>
      </div>

      {/* Repository Section */}
      <div className="bg-surface-container rounded-3xl border border-outline-variant/10 shadow-2xl shadow-black/40 overflow-hidden">
        <div className="p-10 border-b border-outline-variant/10 bg-surface-container-high/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h3 className="text-2xl font-headline font-extrabold tracking-tight mb-2 uppercase">Documenti</h3>
            <p className="text-on-surface-variant font-medium tracking-tight">Archivio Centrale Documentazione</p>
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-surface-container-high text-on-surface px-6 py-3.5 rounded-xl font-bold border border-outline-variant/30 hover:bg-surface-variant transition-all">
              <Download className="w-5 h-5 text-on-surface-variant" />
              Esporta Registro
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/10">
              <Upload className="w-5 h-5" />
              Carica Documento
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="p-10 border-b border-outline-variant/5 grid grid-cols-1 md:grid-cols-3 gap-10 bg-surface-container-low/20">
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Tipologia Documento</label>
            <select className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-all">
              <option>Tutti</option>
              <option>Decreti</option>
              <option>Manuali</option>
              <option>Template</option>
            </select>
          </div>
          <div className="space-y-3 text-on-surface">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Categoria Progetto</label>
            <select className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary/50 transition-all">
              <option>Tutte le Missioni</option>
              <option>M1: Digitalizzazione e Innovazione</option>
              <option>M2: Rivoluzione Verde</option>
              <option>M3: Infrastrutture</option>
            </select>
          </div>
          <div className="space-y-3 text-on-surface">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Intervallo Temporale</label>
            <button className="w-full flex items-center justify-between bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm text-on-surface hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-on-surface-variant" />
                <span>Ultimi 12 mesi</span>
              </div>
              <ChevronRight className="w-4 h-4 rotate-90 opacity-40" />
            </button>
          </div>
        </div>

        {/* List */}
        <div className="overflow-x-auto text-on-surface">
          <table className="w-full text-left">
            <thead className="bg-surface-container-highest/50 text-on-surface-variant">
              <tr>
                <th className="px-10 py-6 text-xs font-bold uppercase tracking-[0.15em]">Documento</th>
                <th className="px-10 py-6 text-xs font-bold uppercase tracking-[0.15em]">Categoria</th>
                <th className="px-10 py-6 text-xs font-bold uppercase tracking-[0.15em]">Data</th>
                <th className="px-10 py-6 text-xs font-bold uppercase tracking-[0.15em]">Dimensione</th>
                <th className="px-10 py-6 text-xs font-bold uppercase tracking-[0.15em] text-right">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-surface-variant/20 transition-all group cursor-default">
                  <td className="px-10 py-8">
                    <div className="flex gap-6 items-start">
                      <div className="p-3 bg-background rounded-xl border border-outline-variant/20 text-primary group-hover:border-primary/30 transition-colors">
                        <FileText className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-headline font-bold text-lg text-on-surface leading-snug group-hover:text-primary transition-colors">{doc.title}</p>
                        <p className="text-sm text-on-surface-variant font-medium opacity-60">{doc.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className="bg-secondary-container/30 text-on-secondary-container px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-outline-variant/5">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-sm font-semibold text-on-surface-variant">{doc.date}</span>
                  </td>
                  <td className="px-10 py-8">
                    <span className="text-sm font-bold text-on-surface-variant opacity-40">{doc.size}</span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-3 bg-background border border-outline-variant/20 rounded-xl hover:text-primary hover:border-primary/30 transition-all">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-3 bg-background border border-outline-variant/20 rounded-xl hover:text-tertiary hover:border-tertiary/30 transition-all">
                        <Download className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DocumentArchive;
