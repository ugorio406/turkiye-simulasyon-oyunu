import React, { useState } from 'react';
import { GameState } from '../types';
import { Newspaper, X, TrendingUp, TrendingDown, Info, Flame, Clock } from 'lucide-react';

interface NewsViewProps {
  state: GameState;
}

export function NewsView({ state }: NewsViewProps) {
  const [selectedNews, setSelectedNews] = useState<{title?: string, message: string, type: string} | null>(null);

  const getIcon = (type: string, className = "w-5 h-5") => {
    switch (type) {
      case 'error': return <TrendingDown className={className} />;
      case 'success': return <TrendingUp className={className} />;
      default: return <Info className={className} />;
    }
  };

  const getCategoryLabel = (type: string) => {
    if (type === 'error') return 'Kriz / Uyarı';
    if (type === 'success') return 'Ekonomi / Gelişme';
    return 'Gündem';
  };

  const getColorClass = (type: string) => {
    if (type === 'error') return 'text-red-400 bg-red-400/10 border-red-400/20';
    if (type === 'success') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
  };

  // Reverse notifications to show newest first, assuming they are pushed to the end
  const news = [...state.notifications].reverse();
  const headline = news.length > 0 ? news[0] : null;
  const remainingNews = news.slice(1);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center border-b-2 border-slate-700 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-white text-slate-900 p-2 rounded-lg">
            <Newspaper className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase font-serif">Türkiye Haber Ajansı</h1>
            <p className="text-sm text-slate-400 tracking-widest uppercase mt-1">
              {state.currentDate.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4 md:mt-0 bg-red-500/10 text-red-400 px-4 py-2 rounded-full border border-red-500/20">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="text-sm font-bold tracking-wider uppercase">Son Dakika</span>
        </div>
      </div>

      {news.length === 0 ? (
         <div className="p-16 text-center bg-slate-800/30 rounded-2xl border border-slate-700/50">
           <Newspaper className="mx-auto text-slate-600 mb-4" size={64} />
           <h3 className="text-xl font-medium text-slate-400">Gündem Sakin</h3>
           <p className="text-slate-500 mt-2">Şu an için raporlanan önemli bir gelişme bulunmamaktadır.</p>
         </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Headline (Manşet) */}
          {headline && (
            <div className="lg:col-span-8 group cursor-pointer" onClick={() => setSelectedNews(headline)}>
              <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 aspect-[16/9] md:aspect-[2/1] flex flex-col justify-end">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-transparent z-10" />
                <div className="absolute top-4 left-4 z-20">
                  <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm border ${getColorClass(headline.type)}`}>
                    {getCategoryLabel(headline.type)}
                  </span>
                </div>
                <div className="relative z-20 p-6 md:p-8">
                  <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 group-hover:text-indigo-300 transition-colors">
                    {headline.title || 'Flaş Gelişme'}
                  </h2>
                  <p className="text-lg text-slate-300 line-clamp-2 leading-relaxed">
                    {headline.message}
                  </p>
                  <div className="flex items-center gap-4 mt-6 text-slate-400 text-sm font-medium">
                    <span className="flex items-center gap-1"><Clock size={16} /> Az Önce</span>
                    <span className="flex items-center gap-1 text-red-400"><Flame size={16} /> Gündem</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Trending sidebar */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2">
              <Flame className="text-orange-500" size={20} />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Öne Çıkanlar</h3>
            </div>
            <div className="flex flex-col gap-4">
              {remainingNews.slice(0, 4).map((item, i) => (
                <div key={i} className="group cursor-pointer flex gap-4 items-start" onClick={() => setSelectedNews(item)}>
                  <h4 className="text-4xl font-black text-slate-700 group-hover:text-slate-500 transition-colors">0{i + 1}</h4>
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${item.type === 'error' ? 'text-red-400' : item.type === 'success' ? 'text-emerald-400' : 'text-blue-400'}`}>
                      {getCategoryLabel(item.type)}
                    </span>
                    <h5 className="text-base font-bold text-slate-200 group-hover:text-white leading-snug mt-1 mb-2 line-clamp-2">
                      {item.title || 'Önemli Gelişme'}
                    </h5>
                    <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed">
                      {item.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grid of older news */}
          {remainingNews.length > 4 && (
            <div className="lg:col-span-12 mt-4">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-700 pb-2">
                <Clock className="text-slate-400" size={20} />
                <h3 className="text-lg font-bold text-white uppercase tracking-wider">Geçmiş Haberler</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {remainingNews.slice(4).map((item, i) => (
                  <div key={i} onClick={() => setSelectedNews(item)} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:bg-slate-800 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-3">
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-sm ${getColorClass(item.type)}`}>
                        {getCategoryLabel(item.type)}
                      </span>
                    </div>
                    <h5 className="font-bold text-lg text-slate-200 group-hover:text-white mb-2 line-clamp-2 leading-tight">
                      {item.title || 'Gündem Özeti'}
                    </h5>
                    <p className="text-sm text-slate-400 line-clamp-3">
                      {item.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-0 shadow-2xl max-w-2xl w-full overflow-hidden flex flex-col">
            <div className={`h-2 w-full ${selectedNews.type === 'error' ? 'bg-red-500' : selectedNews.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
            <div className="p-8">
              <div className="flex justify-between items-start mb-6 gap-4 border-b border-slate-800 pb-6">
                <div className="flex gap-4 items-center">
                   <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                     {getIcon(selectedNews.type, "w-8 h-8")}
                   </div>
                   <div>
                     <span className={`inline-block px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm mb-2 ${getColorClass(selectedNews.type)}`}>
                       {getCategoryLabel(selectedNews.type)}
                     </span>
                     <h3 className="text-2xl md:text-3xl font-black text-white font-serif">
                       {selectedNews.title || 'Haber Detayı'}
                     </h3>
                   </div>
                </div>
                <button onClick={() => setSelectedNews(null)} className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors shrink-0">
                  <X size={24} />
                </button>
              </div>
              
              <div className="text-slate-300 leading-relaxed text-lg font-serif mb-8 whitespace-pre-wrap">
                {selectedNews.message}
              </div>
              
              <div className="flex justify-end pt-4 border-t border-slate-800">
                <button onClick={() => setSelectedNews(null)} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors font-bold tracking-wide uppercase text-sm">
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
