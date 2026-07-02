import React, { useState } from 'react';
import { GameState } from '../types';
import { X, Settings, Check, Ban, Plus, Trash2, Search, Play } from 'lucide-react';
import { CRISIS_EVENTS } from '../data/crisisEvents';

interface SettingsModalProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
  onClose: () => void;
}

export function SettingsModal({ state, setState, onClose }: SettingsModalProps) {
  const settings = state.gameSettings || {
    disableElections: false,
    winAllElections: false,
    disabledEvents: []
  };

  const [activeTab, setActiveTab] = useState<'general' | 'events'>('general');
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  const [cheatAmount, setCheatAmount] = useState<number>(1000000000); // 1 Milyar default
  const [inflationCheat, setInflationCheat] = useState<number>(5); // 5% default

  const updateSettings = (updates: Partial<typeof settings>) => {
    setState(prev => ({
      ...prev,
      gameSettings: {
        disableElections: prev.gameSettings?.disableElections ?? false,
        winAllElections: prev.gameSettings?.winAllElections ?? false,
        disabledEvents: prev.gameSettings?.disabledEvents ?? [],
        ...updates
      }
    }));
  };

  const toggleEvent = (eventId: string) => {
    const isDisabled = settings.disabledEvents.includes(eventId);
    if (isDisabled) {
      updateSettings({ disabledEvents: settings.disabledEvents.filter(id => id !== eventId) });
    } else {
      updateSettings({ disabledEvents: [...settings.disabledEvents, eventId] });
    }
  };

  const triggerEvent = (eventId: string) => {
    setState(prev => {
      // Remove from disabled and add to active
      const newDisabled = (prev.gameSettings?.disabledEvents || []).filter(id => id !== eventId);
      return {
        ...prev,
        gameSettings: {
          ...(prev.gameSettings || { disableElections: false, winAllElections: false, disabledEvents: [] }),
          disabledEvents: newDisabled
        },
        activeEventIds: [...(prev.activeEventIds || []).filter(id => id !== eventId), eventId]
      };
    });
    onClose();
  };

  const filteredEvents = Object.values(CRISIS_EVENTS).filter(e => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return e.subject.toLowerCase().includes(q) || e.message.toLowerCase().includes(q) || e.id.toLowerCase().includes(q);
    }
    return true;
  });

  const getEventCategory = (event: typeof filteredEvents[0]) => {
    const s = event.sender.toLocaleLowerCase('tr-TR');
    if (s.includes('dışişleri') || s.includes('avrupa')) return 'Dış İşleri';
    if (s.includes('maliye') || s.includes('ekonomi') || s.includes('hazine') || s.includes('merkez bankası') || s.includes('bddk') || s.includes('tüsiad') || s.includes('ticaret') || s.includes('sanayi') || s.includes('borsa') || s.includes('banka') || s.includes('ihracatçı') || s.includes('tisk') || s.includes('bütçe') || s.includes('spk') || s.includes('tobb')) return 'Ekonomi ve Maliye';
    if (s.includes('içişleri') || s.includes('emniyet') || s.includes('istihbarat') || s.includes('mit')) return 'İç İşleri ve Güvenlik';
    if (s.includes('aile') || s.includes('sosyal') || s.includes('çalışma') || s.includes('sosyoloji')) return 'Sosyal ve Çalışma';
    if (s.includes('sağlık')) return 'Sağlık';
    if (s.includes('eğitim')) return 'Eğitim';
    if (s.includes('tarım')) return 'Tarım';
    if (s.includes('adalet') || s.includes('mahkeme')) return 'Adalet';
    if (s.includes('iletişim') || s.includes('siyasi')) return 'İletişim ve Siyaset';
    if (event.id.startsWith('ev_')) return 'Hikaye / Zincirleme Eventler';
    return 'Diğer';
  };

  const groupedEvents = filteredEvents.reduce((acc, event) => {
    const cat = getEventCategory(event);
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(event);
    return acc;
  }, {} as Record<string, typeof filteredEvents>);

  const toggleCategory = (category: string, removeAll: boolean) => {
    const idsInCategory = groupedEvents[category].map(e => e.id);
    if (removeAll) {
      const newDisabled = Array.from(new Set([...settings.disabledEvents, ...idsInCategory]));
      updateSettings({ disabledEvents: newDisabled });
    } else {
      const newDisabled = settings.disabledEvents.filter(id => !idsInCategory.includes(id));
      updateSettings({ disabledEvents: newDisabled });
    }
  };

  const toggleAllEvents = (removeAll: boolean) => {
    if (removeAll) {
      updateSettings({ disabledEvents: Object.values(CRISIS_EVENTS).map(e => e.id) });
    } else {
      updateSettings({ disabledEvents: [] });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <Settings className="h-6 w-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Oyun İçi Editörü (Hileler)</h2>
              <p className="text-sm text-slate-400">Oyunun gidişatına müdahale edin</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex border-b border-slate-800">
          <button
            className={`flex-1 py-3 px-4 font-medium text-sm transition-colors ${activeTab === 'general' ? 'text-indigo-400 border-b-2 border-indigo-400 bg-indigo-400/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            onClick={() => setActiveTab('general')}
          >
            Genel Ayarlar
          </button>
          <button
            className={`flex-1 py-3 px-4 font-medium text-sm transition-colors ${activeTab === 'events' ? 'text-indigo-400 border-b-2 border-indigo-400 bg-indigo-400/10' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
            onClick={() => setActiveTab('events')}
          >
            Eventler
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Oyun İçi Seçimleri Geçersiz Kıl</h3>
                  <p className="text-slate-400 text-sm mt-1">Bu seçenek aktifken oyunda planlanan hiçbir seçim yapılmaz.</p>
                </div>
                <button
                  onClick={() => updateSettings({ disableElections: !settings.disableElections })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.disableElections ? 'bg-indigo-500' : 'bg-slate-600'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.disableElections ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Tüm Seçimleri Kazan</h3>
                  <p className="text-slate-400 text-sm mt-1">Bu seçenek aktifken girdiğiniz tüm seçimleri hileli bir şekilde %51 ile kazanırsınız.</p>
                </div>
                <button
                  onClick={() => updateSettings({ winAllElections: !settings.winAllElections })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${settings.winAllElections ? 'bg-indigo-500' : 'bg-slate-600'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${settings.winAllElections ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-white mb-1">Hazineye Para Ekle</h3>
                <p className="text-slate-400 text-sm mb-4">Belirttiğiniz miktarı doğrudan hazineye ekler.</p>
                <div className="flex items-center gap-4">
                  <input 
                    type="number" 
                    value={cheatAmount}
                    onChange={(e) => setCheatAmount(Number(e.target.value))}
                    className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2 outline-none focus:border-indigo-500"
                  />
                  <button 
                    onClick={() => {
                      setState(prev => ({ ...prev, budget: prev.budget + cheatAmount }));
                      setCheatAmount(1000000000);
                    }}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Plus size={18} />
                    Ekle
                  </button>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-white mb-1">Enflasyonu Değiştir (%)</h3>
                <p className="text-slate-400 text-sm mb-4">Mevcut enflasyon oranına belirtilen değeri ekler. (Düşürmek için eksi değer girin)</p>
                <div className="flex items-center gap-4">
                  <input 
                    type="number" 
                    value={inflationCheat}
                    onChange={(e) => setInflationCheat(Number(e.target.value))}
                    className="flex-1 bg-slate-900 border border-slate-700 text-white rounded-lg px-4 py-2 outline-none focus:border-indigo-500"
                  />
                  <button 
                    onClick={() => {
                      setState(prev => ({ ...prev, inflation: Math.max(0, prev.inflation + inflationCheat) }));
                      setInflationCheat(5);
                    }}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Play size={18} />
                    Uygula
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'events' && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleAllEvents(false)}
                    className="text-sm font-medium px-4 py-2 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-md border border-emerald-500/20 transition-colors"
                  >
                    Tüm Eventleri Aç
                  </button>
                  <button
                    onClick={() => toggleAllEvents(true)}
                    className="text-sm font-medium px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-md border border-red-500/20 transition-colors"
                  >
                    Tüm Eventleri Kapat
                  </button>
                </div>
                <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-thin">
                  <button
                    onClick={() => setSelectedCategory('Tümü')}
                    className={`shrink-0 text-sm font-medium px-3 py-1.5 rounded-full transition-colors border ${
                      selectedCategory === 'Tümü'
                        ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                        : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    Tümü
                  </button>
                  {Object.keys(groupedEvents).map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`shrink-0 text-sm font-medium px-3 py-1.5 rounded-full transition-colors border ${
                        selectedCategory === cat
                          ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30'
                          : 'bg-slate-800/50 text-slate-400 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Event ID, başlık veya açıklama ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-900 border border-slate-700 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 p-2.5 outline-none"
                />
              </div>

              <div className="space-y-6 mt-4">
                {Object.entries(groupedEvents)
                  .filter(([category]) => selectedCategory === 'Tümü' || category === selectedCategory)
                  .map(([category, events]) => {
                  const categoryDisabledEventsCount = events.filter(e => settings.disabledEvents.includes(e.id)).length;
                  const allDisabled = categoryDisabledEventsCount === events.length && events.length > 0;
                  
                  return (
                    <div key={category} className="space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-700/50 pb-2">
                        <h3 className="text-lg font-bold text-white flex items-center gap-2">
                          <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-sm">{events.length}</span>
                          {category}
                        </h3>
                        <div className="flex gap-2">
                          <button
                            onClick={() => toggleCategory(category, false)}
                            className="text-xs font-medium px-2.5 py-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 rounded-md border border-emerald-500/20 transition-colors"
                          >
                            Tümünü Aç
                          </button>
                          <button
                            onClick={() => toggleCategory(category, true)}
                            className="text-xs font-medium px-2.5 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-md border border-red-500/20 transition-colors"
                          >
                            Tümünü Kapat
                          </button>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {events.map(event => {
                          const isDisabled = settings.disabledEvents.includes(event.id);
                          return (
                            <div key={event.id} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                              <div className="flex-1 min-w-0 opacity-100 transition-opacity" style={{ opacity: isDisabled ? 0.6 : 1 }}>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700">
                                    {event.id}
                                  </span>
                                  <h4 className="font-semibold text-white truncate" title={event.subject}>{event.subject}</h4>
                                </div>
                                <p className="text-sm text-slate-400 line-clamp-2" title={event.message}>{event.message}</p>
                              </div>
                              <div className="flex gap-2 w-full md:w-auto shrink-0">
                                <button
                                  onClick={() => toggleEvent(event.id)}
                                  className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-colors border ${
                                    isDisabled 
                                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20' 
                                      : 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20'
                                  }`}
                                >
                                  {isDisabled ? <Plus size={16} /> : <Ban size={16} />}
                                  {isDisabled ? 'Geri Ekle' : 'Kaldır'}
                                </button>
                                <button
                                  onClick={() => triggerEvent(event.id)}
                                  className="flex-1 md:flex-none flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-medium text-sm bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
                                >
                                  <Play size={16} />
                                  Tetikle
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                {Object.keys(groupedEvents).length === 0 && (
                  <div className="text-center py-8 text-slate-400">
                    Arama kriterlerine uygun event bulunamadı.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
