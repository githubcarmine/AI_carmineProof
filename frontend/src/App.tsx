import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PnrrDashboard from './components/PnrrDashboard';
import NewsDashboard from './components/NewsDashboard';
import ProjectsExplorer from './components/ProjectsExplorer';
import DocumentArchive from './components/DocumentArchive';
import PerformanceAnalysis from './components/PerformanceAnalysis';
import LanguageSwitcher from './components/LanguageSwitcher';
import UsersDashboard from './components/UsersDashboard';
import { LayoutDashboard, Bell, Search, Landmark, ChevronRight, FileText, PieChart, Users } from 'lucide-react';
import { useState, Suspense } from 'react';
import { useTranslation } from 'react-i18next';

const queryClient = new QueryClient();

export const AppContent = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen bg-background text-on-background font-body overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-surface-container border-r border-outline-variant/30 flex flex-col transition-all duration-300 shadow-2xl z-20">
          <div className="p-8 flex items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Landmark className="w-8 h-8 text-primary" />
            </div>
            <h1 className="font-headline font-extrabold text-2xl tracking-tight text-on-surface">PNRR Monitor</h1>
          </div>
          
          <nav className="flex-1 px-6 mt-4 space-y-3">
            <button 
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'projects' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <LayoutDashboard className={`w-5 h-5 ${activeTab === 'projects' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">{t('sidebar.dashboard')}</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'projects' ? 'opacity-100' : ''}`} />
            </button>

            <button 
              onClick={() => setActiveTab('explorer')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'explorer' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <Search className={`w-5 h-5 ${activeTab === 'explorer' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">Progetti Explorer</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'explorer' ? 'opacity-100' : ''}`} />
            </button>

            <button 
              onClick={() => setActiveTab('news')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'news' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <Bell className={`w-5 h-5 ${activeTab === 'news' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">{t('sidebar.updates')}</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'news' ? 'opacity-100' : ''}`} />
            </button>

            <button 
              onClick={() => setActiveTab('archive')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'archive' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <FileText className={`w-5 h-5 ${activeTab === 'archive' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">{t('sidebar.archive')}</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'archive' ? 'opacity-100' : ''}`} />
            </button>

            <button 
              onClick={() => setActiveTab('performance')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'performance' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <PieChart className={`w-5 h-5 ${activeTab === 'performance' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">{t('sidebar.performance')}</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'performance' ? 'opacity-100' : ''}`} />
            </button>

            <button 
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 group ${
                activeTab === 'users' 
                ? 'bg-secondary-container text-on-secondary-container shadow-sm' 
                : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <Users className={`w-5 h-5 ${activeTab === 'users' ? 'text-primary' : ''}`} />
                <span className="font-semibold tracking-wide">Gestione Utenti</span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 transition-opacity group-hover:opacity-100 ${activeTab === 'users' ? 'opacity-100' : ''}`} />
            </button>
          </nav>

          <div className="p-6 mt-auto">
            <div className="p-6 bg-primary-container/20 rounded-2xl border border-primary/10">
              <p className="text-sm font-semibold text-primary mb-2 uppercase tracking-widest">{t('sidebar.premium')}</p>
              <p className="text-xs text-on-surface-variant leading-relaxed">Sblocca analisi predittive e report regionali dettagliati.</p>
              <button className="mt-4 w-full bg-primary text-on-primary py-2 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform">{t('sidebar.upgrade')}</button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {/* Header */}
          <header className="h-20 border-b border-outline-variant/30 flex items-center justify-between px-10 bg-surface/80 backdrop-blur-md z-10">
            <div className="flex gap-10 font-headline font-bold text-sm uppercase tracking-[0.2em]">
              <span className="text-primary border-b-2 border-primary pb-7 cursor-default">{t('header.dashboard')}</span>
              <span className="text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors pb-7">{t('header.database')}</span>
            </div>
            <div className="flex items-center gap-6">
              <div className="relative group">
                <Search className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors cursor-pointer" />
              </div>
              <LanguageSwitcher />
              <div className="w-10 h-10 rounded-full border-2 border-primary/20 p-0.5">
                <div className="w-full h-full rounded-full bg-gradient-to-tr from-primary to-tertiary"></div>
              </div>
            </div>
          </header>

          {/* Content Area */}
          <section className="flex-1 p-10 overflow-y-auto custom-scrollbar bg-surface-container-lowest/30">
            <div className="max-w-[1600px] mx-auto">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-4xl font-headline font-extrabold tracking-tight mb-3 text-on-surface">
                    {activeTab === 'projects' ? t('dashboard.title') : activeTab === 'news' ? t('news.title') : activeTab === 'archive' ? t('sidebar.archive') : activeTab === 'performance' ? t('sidebar.performance') : activeTab === 'users' ? 'Gestione Utenti' : 'Explorer Progetti'}
                  </h2>
                  <p className="text-on-surface-variant text-lg font-medium">
                    {activeTab === 'projects' 
                      ? t('dashboard.subtitle') 
                      : activeTab === 'news' 
                      ? t('news.subtitle')
                      : activeTab === 'archive'
                      ? 'Gestione centrale della documentazione istituzionale.'
                      : activeTab === 'performance'
                      ? 'Analisi granulare dei flussi finanziari e avanzamento lavori.'
                      : activeTab === 'users'
                      ? 'Visualizza, aggiungi, modifica ed esporta gli account del portale.'
                      : 'Ricerca avanzata dei progetti PNRR per CUP e territorio.'}
                  </p>
                </div>
                <button className="flex items-center gap-3 bg-surface-container-high text-on-surface px-6 py-3 rounded-xl font-bold border border-outline-variant/30 hover:bg-surface-variant transition-all">
                  <ChevronRight className="w-5 h-5 rotate-90" />
                  {t('dashboard.export')}
                </button>
              </div>

              <Suspense fallback={<div className="p-10 text-on-surface-variant font-bold tracking-widest uppercase text-sm animate-pulse">Sincronizzazione Dati...</div>}>
                {activeTab === 'projects' && <PnrrDashboard />}
                {activeTab === 'news' && <NewsDashboard />}
                {activeTab === 'explorer' && <ProjectsExplorer />}
                {activeTab === 'archive' && <DocumentArchive />}
                {activeTab === 'performance' && <PerformanceAnalysis />}
                {activeTab === 'users' && <UsersDashboard />}
              </Suspense>
            </div>
          </section>
        </main>
      </div>
    </QueryClientProvider>
  );
};

function App() {
  return <AppContent />;
}

export default App
