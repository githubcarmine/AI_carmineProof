import { useQuery } from '@tanstack/react-query';
import { MapPin, Briefcase, TrendingUp, Search } from 'lucide-react';
import PnrrCharts from './PnrrCharts';
import { useTranslation } from 'react-i18next';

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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const PnrrDashboard = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery<ProjectPage>({
    queryKey: ['pnrr-projects'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}/api/pnrr/projects?page=0&size=10`);
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  if (isLoading) return (
    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4"></div>
      <p className="text-on-surface-variant font-medium tracking-widest uppercase text-sm">Sincronizzazione Dati...</p>
    </div>
  );

  if (error) return (
    <div className="bg-error-container/20 border border-error/20 p-8 rounded-2xl text-center">
      <p className="text-error font-bold mb-2">Errore Critico nel Recupero Dati</p>
      <p className="text-on-error-container/60 text-sm">{error.message}</p>
    </div>
  );

  const projects = data?.content || [];
  const totalProjects = data?.totalElements || 0;
  const totalFunding = projects.reduce((acc, curr) => acc + curr.totalFunding, 0);

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-surface-container p-8 rounded-2xl shadow-lg shadow-black/20 border border-outline-variant/10 relative overflow-hidden group hover:bg-surface-container-high transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <Briefcase className="w-24 h-24 text-primary" />
          </div>
          <p className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4">{t('dashboard.kpis.projects')}</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-5xl font-headline font-extrabold text-on-surface tracking-tighter">{totalProjects}</h3>
            <span className="text-tertiary font-bold text-sm flex items-center gap-1">
              <TrendingUp className="w-4 h-4" /> +12%
            </span>
          </div>
        </div>

        <div className="bg-surface-container p-8 rounded-2xl shadow-lg shadow-black/20 border border-outline-variant/10 relative overflow-hidden group hover:bg-surface-container-high transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-24 h-24 text-tertiary" />
          </div>
          <p className="text-xs font-bold text-tertiary uppercase tracking-[0.2em] mb-4">{t('dashboard.kpis.funding')}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-tertiary/60 text-2xl font-bold">€</span>
            <h3 className="text-5xl font-headline font-extrabold text-on-surface tracking-tighter">
              {(totalFunding / 1000000).toFixed(1)}
              <span className="text-2xl ml-1 text-on-surface-variant/40 italic">M</span>
            </h3>
          </div>
        </div>

        <div className="bg-surface-container p-8 rounded-2xl shadow-lg shadow-black/20 border border-outline-variant/10 relative overflow-hidden group hover:bg-surface-container-high transition-colors">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
            <MapPin className="w-24 h-24 text-secondary" />
          </div>
          <p className="text-xs font-bold text-secondary uppercase tracking-[0.2em] mb-4">{t('dashboard.kpis.regions')}</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-5xl font-headline font-extrabold text-on-surface tracking-tighter">
              {new Set(projects.map(p => p.region)).size}
            </h3>
            <span className="text-on-surface-variant/40 font-bold text-sm uppercase">Copertura 100%</span>
          </div>
        </div>
      </div>

      {/* Visualizations */}
      <section className="animate-in slide-in-from-bottom-4 duration-1000">
        <PnrrCharts projects={projects} />
      </section>

      {/* Projects Explorer */}
      <div className="bg-surface-container rounded-2xl shadow-2xl shadow-black/40 border border-outline-variant/10 overflow-hidden">
        <div className="p-8 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-high/30">
          <div className="flex items-center gap-4">
            <div className="w-2 h-8 bg-primary rounded-full"></div>
            <h3 className="text-xl font-headline font-bold text-on-surface tracking-tight">{t('dashboard.table.title')}</h3>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Cerca per CUP o Titolo..." 
              className="bg-background/50 border border-outline-variant/20 rounded-xl pl-12 pr-6 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all w-80"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-highest/50 text-on-surface-variant">
              <tr>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-[0.1em]">{t('dashboard.table.cup')}</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-[0.1em]">{t('dashboard.table.projectTitle')}</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-[0.1em]">{t('dashboard.table.sector')}</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-[0.1em]">{t('dashboard.table.region')}</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-[0.1em] text-right">{t('dashboard.table.funding')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-surface-variant/30 transition-all cursor-default group">
                  <td className="px-8 py-6">
                    <span className="bg-background border border-outline-variant/20 px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-primary group-hover:border-primary/30 transition-colors">
                      {project.cup}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="max-w-md">
                      <p className="font-bold text-on-surface leading-snug mb-1 group-hover:text-primary transition-colors">{project.title}</p>
                      <p className="text-xs text-on-surface-variant/60 uppercase font-bold tracking-widest">{project.status}</p>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-sm font-medium text-on-surface-variant">{project.sector}</span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-on-surface-variant/40" />
                      <span className="text-sm font-medium text-on-surface-variant">{project.region}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-lg font-headline font-extrabold text-on-surface tracking-tight group-hover:text-tertiary transition-colors">
                      €{project.totalFunding.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {projects.length === 0 && (
          <div className="p-20 text-center text-on-surface-variant/40 italic">
            Nessun record trovato per i criteri selezionati.
          </div>
        )}
      </div>
    </div>
  );
};

export default PnrrDashboard;
