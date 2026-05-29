import { useQuery } from '@tanstack/react-query';
import { Clock, Map, Star, Wallet, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Project {
  id: number;
  cup: string;
  title: string;
  description: string;
  sector: string;
  region: string;
  totalFunding: number;
  status: string;
}

interface ProjectPage {
  content: Project[];
  totalElements: number;
}

const COLORS = ['#b9c7e4', '#e9c176', '#3c475a', '#515f78', '#74829d'];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const PerformanceAnalysis = () => {
  const { data, isLoading } = useQuery<ProjectPage>({
    queryKey: ['pnrr-projects-analysis'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}/api/pnrr/projects?page=0&size=100`);
      return response.json();
    },
  });

  const projects = data?.content || [];
  const totalFunding = projects.reduce((acc, curr) => acc + curr.totalFunding, 0);

  // Dynamic Sector aggregation
  const sectorMap = projects.reduce((acc, project) => {
    acc[project.sector] = (acc[project.sector] || 0) + project.totalFunding;
    return acc;
  }, {} as Record<string, number>);

  const missionData = Object.entries(sectorMap).map(([name, value]) => ({ name, value: value / 1000000 })); // in Millions

  // Dynamic Region aggregation
  const regionMap = projects.reduce((acc, project) => {
    acc[project.region] = (acc[project.region] || 0) + project.totalFunding;
    return acc;
  }, {} as Record<string, number>);

  const regionData = Object.entries(regionMap).map(([area, val]) => ({ area, val: `€${(val / 1000000).toFixed(1)}M` }));

  const handleDownloadReport = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/pnrr/projects/stats/monthly`);
      if (!response.ok) {
        const errDetails = await response.text();
        throw new Error(`Errore HTTP ${response.status} dal server. Dettagli: ${errDetails}`);
      }
      const data = await response.json();

      if (!data || data.length === 0) {
        alert('Nessun dato statistico disponibile per il report.');
        return;
      }

      // Converti l'array JSON in una stringa CSV
      const headers = Object.keys(data[0]).join(',');
      const rows = data.map((row: any) => Object.values(row).map(val => `"${val}"`).join(','));
      const csvContent = [headers, ...rows].join('\n');

      // Crea il Blob e avvia il download forzato
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'report_carmine_mensile_settore.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Errore durante la generazione del report:', error);
      alert(`Si è verificato un errore durante la generazione del report CSV: ${(error as Error).message}`);
    }
  };

  if (isLoading) return <div className="p-8 text-center animate-pulse">Sincronizzazione Analisi...</div>;

  return (
    <div className="space-y-12 animate-in fade-in duration-700 text-on-surface">
      {/* Strategic KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Progetti Totali', value: projects.length.toString(), trend: '+12.4%', icon: Activity, color: 'text-primary' },
          { label: 'Settori Coinvolti', value: Object.keys(sectorMap).length.toString(), trend: 'Espansione', icon: Clock, color: 'text-tertiary' },
          { label: 'Regioni Coperte', value: Object.keys(regionMap).length.toString(), trend: 'Top: Lombardia', icon: Star, color: 'text-secondary' },
          { label: 'Totale Impegnato', value: `€${(totalFunding / 1000000).toFixed(1)}M`, trend: '98% Budget', icon: Wallet, color: 'text-primary' },
        ].map((kpi, i) => (
          <div key={i} className="bg-surface-container p-8 rounded-3xl border border-outline-variant/10 shadow-xl relative overflow-hidden group">
            <kpi.icon className={`w-12 h-12 ${kpi.color} opacity-10 absolute -right-2 -top-2 group-hover:scale-110 transition-transform`} />
            <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-[0.2em] mb-4">{kpi.label}</p>
            <h3 className="text-3xl font-headline font-extrabold mb-2 tracking-tighter">{kpi.value}</h3>
            <p className="text-xs font-bold text-primary flex items-center gap-1 opacity-80">{kpi.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Missions Distribution */}
        <div className="bg-surface-container rounded-3xl p-10 border border-outline-variant/10 shadow-2xl">
          <h3 className="text-xl font-headline font-bold mb-10 flex items-center gap-4">
            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
            Ripartizione Settoriale (€M)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={missionData} layout="vertical" margin={{ left: 40 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  width={150} 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#c5c6cd', fontSize: 10, fontWeight: 'bold' }}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                  contentStyle={{ backgroundColor: '#112036', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                  {missionData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={handleDownloadReport} className="bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20">
              Scarica Report Carmine
            </button>
          </div>
        </div>

        {/* Territorial Focus Map Placeholder */}
        <div className="bg-surface-container rounded-3xl p-10 border border-outline-variant/10 shadow-2xl relative overflow-hidden">
          <h3 className="text-xl font-headline font-bold mb-4 flex items-center gap-4">
            <div className="w-1.5 h-6 bg-tertiary rounded-full"></div>
            Focus Territoriale
          </h3>
          <p className="text-on-surface-variant font-medium mb-8">Dati territoriali aggiornati dinamicamente dai progetti attivi nel database.</p>
          
          <div className="grid grid-cols-2 gap-6 relative z-10">
            {regionData.slice(0, 4).map((reg, i) => (
              <div key={i} className="p-6 bg-background/40 rounded-2xl border border-outline-variant/10 hover:border-primary/30 transition-colors">
                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest mb-1 line-clamp-1">{reg.area}</p>
                <p className="text-xl font-headline font-extrabold text-on-surface">{reg.val}</p>
              </div>
            ))}
          </div>
          <Map className="w-64 h-64 text-primary opacity-5 absolute -right-10 -bottom-10 rotate-12" />
        </div>
      </div>
    </div>
  );
};

export default PerformanceAnalysis;
