import { useQuery } from '@tanstack/react-query';
import { ExternalLink, Calendar, Newspaper, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  url: string;
  publishedAt: string;
  source: string;
}

interface NewsPage {
  content: NewsArticle[];
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const NewsDashboard = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery<NewsPage>({
    queryKey: ['government-news'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}/api/pnrr/news?page=0&size=10`);
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    },
  });

  if (isLoading) return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="h-64 bg-surface-container/50 rounded-2xl animate-pulse border border-outline-variant/10"></div>
      ))}
    </div>
  );

  if (error) return (
    <div className="bg-error-container/20 border border-error/20 p-8 rounded-2xl text-center">
      <p className="text-error font-bold mb-2">Errore Aggregazione Notizie</p>
      <p className="text-on-error-container/60 text-sm">{error.message}</p>
    </div>
  );

  const articles = data?.content || [];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-in fade-in slide-in-from-bottom-4 duration-1000 text-on-surface">
      {articles.map((article) => (
        <div key={article.id} className="group bg-surface-container rounded-2xl shadow-xl shadow-black/20 border border-outline-variant/5 flex flex-col h-full hover:bg-surface-container-high transition-all duration-300 relative overflow-hidden">
          <div className="p-8 flex flex-col h-full relative z-10">
            <div className="flex items-center justify-between mb-6">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.15em] bg-primary/10 text-primary border border-primary/20">
                {article.source}
              </span>
              <div className="flex items-center text-xs font-bold text-on-surface-variant/40 uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5 mr-2" />
                {new Date(article.publishedAt).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })}
              </div>
            </div>
            
            <h3 className="text-2xl font-headline font-extrabold text-on-surface mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
              {article.title}
            </h3>
            
            <p className="text-on-surface-variant text-base leading-relaxed mb-8 flex-grow line-clamp-3 font-medium opacity-80">
              {article.summary}
            </p>
            
            <div className="pt-6 border-t border-outline-variant/10 mt-auto flex justify-between items-center">
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-bold text-tertiary hover:text-white transition-colors group/link"
              >
                {t('news.readMore')}
                <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
              </a>
              <ExternalLink className="w-4 h-4 text-on-surface-variant/20" />
            </div>
          </div>
          
          {/* Background Decorative Element */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
        </div>
      ))}
      
      {articles.length === 0 && (
        <div className="col-span-full py-32 text-center bg-surface-container/30 rounded-3xl border-2 border-dashed border-outline-variant/10">
          <Newspaper className="w-16 h-16 mx-auto mb-6 text-on-surface-variant/20" />
          <h4 className="text-xl font-headline font-bold text-on-surface-variant/60 mb-2">{t('news.empty')}</h4>
          <p className="text-on-surface-variant/40 max-w-md mx-auto">Non sono state trovate notizie recenti riguardanti il PNRR. Il sistema proverà ad aggiornarsi automaticamente.</p>
        </div>
      )}
    </div>
  );
};

export default NewsDashboard;
