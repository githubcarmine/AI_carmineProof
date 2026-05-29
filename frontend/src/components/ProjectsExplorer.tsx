import { useQuery } from '@tanstack/react-query';
import { Filter, Download, User, Mail, Calendar, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Project {
  id: number;
  cup: string;
  title: string;
  description: string;
  sector: string;
  region: string;
  totalFunding: number;
  startDate?: string;
  status: string;
}

interface ProjectPage {
  content: Project[];
  totalElements: number;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const ProjectsExplorer = () => {
  const { data, isLoading } = useQuery<ProjectPage>({
    queryKey: ['pnrr-projects-explorer'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}/api/pnrr/projects?page=0&size=10`);
      return response.json();
    },
  });

  const projects = data?.content || [];

  // Compute trend data dynamically from project start dates
  const trendMap = projects.reduce((acc, project) => {
    if (!project.startDate) return acc;
    const date = new Date(project.startDate);
    const monthYear = date.toLocaleString('it-IT', { month: 'short', year: '2-digit' });
    acc[monthYear] = (acc[monthYear] || 0) + (project.totalFunding / 1000000000); // in Billions
    return acc;
  }, {} as Record<string, number>);

  const trendData = Object.entries(trendMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const totalFunding = projects.reduce((acc, curr) => acc + curr.totalFunding, 0);

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Trends Section */}
      <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant/10 shadow-2xl shadow-black/20">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">Trend Approvazioni</p>
            <h3 className="text-2xl font-headline font-extrabold text-on-surface tracking-tight">Evoluzione Temporale</h3>
          </div>
          <div className="text-right">
            <p className="text-3xl font-headline font-extrabold text-tertiary tracking-tighter">€{(totalFunding / 1000000000).toFixed(1)}B</p>
            <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Validazioni Mensili</p>
          </div>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b9c7e4" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#b9c7e4" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#c5c6cd', fontSize: 10}} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#112036', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#b9c7e4', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="value" stroke="#b9c7e4" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-surface-container-high/50 rounded-2xl p-8 border border-outline-variant/10 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-8">
          <Filter className="w-5 h-5 text-primary" />
          <h4 className="font-bold text-on-surface uppercase tracking-widest text-xs">Filtri Avanzati</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1 text-on-surface">Regione Target</label>
            <select className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary/50">
              <option>Tutte le Regioni</option>
              <option>Lazio</option>
              <option>Lombardia</option>
              <option>Sicilia</option>
            </select>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1 text-on-surface">Settore Strategico</label>
            <select className="w-full bg-background/50 border border-outline-variant/20 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary/50">
              <option>Tutti i Settori</option>
              <option>Transizione Ecologica</option>
              <option>Digitalizzazione</option>
              <option>Infrastrutture</option>
            </select>
          </div>
          <div className="space-y-3 text-on-surface">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest ml-1">Range Finanziamento</label>
            <div className="h-10 flex items-center px-4 bg-background/30 rounded-xl border border-outline-variant/10 italic text-xs text-on-surface-variant/40">
              Configura range...
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="space-y-8">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xl font-headline font-bold text-on-surface tracking-tight">Progetti Recenti</h3>
          <button className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest hover:text-white transition-colors">
            <Download className="w-4 h-4" />
            Esporta Dati
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map(i => <div key={i} className="h-80 bg-surface-container rounded-3xl animate-pulse" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map(project => (
              <div key={project.id} className="group bg-surface-container rounded-3xl border border-outline-variant/10 shadow-xl shadow-black/20 overflow-hidden hover:bg-surface-container-high transition-all duration-300">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6 text-on-surface">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{project.sector}</span>
                      <h4 className="text-xl font-headline font-extrabold tracking-tight group-hover:text-primary transition-colors">{project.title}</h4>
                    </div>
                    <span className="bg-background/50 border border-outline-variant/20 px-3 py-1 rounded-lg text-[10px] font-mono font-bold text-on-surface-variant group-hover:border-primary/30 transition-colors">
                      {project.cup}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8 text-on-surface">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Soggetto Attuatore</p>
                      <p className="text-sm font-semibold">{project.region}</p>
                    </div>
                    <div className="space-y-1 text-right">
                      <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Importo Allocato</p>
                      <p className="text-lg font-headline font-extrabold text-tertiary">€{project.totalFunding.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="p-6 bg-background/30 rounded-2xl border border-outline-variant/5 space-y-6 text-on-surface">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-tighter opacity-40">Referente</p>
                          <p className="text-xs font-bold">Ing. Responsabile</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors">
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-1 text-on-surface">
                        <span>Avanzamento</span>
                        <span className="text-primary">65%</span>
                      </div>
                      <div className="h-1.5 w-full bg-background/50 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: '65%' }} />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 text-on-surface">
                      <div className="flex items-center gap-2 text-on-surface-variant/60">
                        <Calendar className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Deadline 12/2025</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                        {project.status}
                        <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsExplorer;
