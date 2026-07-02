import React, { useState } from 'react';
import { 
  Activity, X, Mail, MailOpen, Star, Paperclip, MoreVertical, Archive, Trash2, Search, AlertTriangle
} from 'lucide-react';
import { GameState } from '../types';
import { CRISIS_EVENTS } from '../data/crisisEvents';
import { getEventMinisterId, getMinisterChoiceForEvent } from '../utils/eventUtils';

interface DashboardViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function DashboardView({ state, setState }: DashboardViewProps) {
  const [selectedMail, setSelectedMail] = useState<any | null>(null);

  const stats = [
    { label: 'Kamu Bütçesi', value: `₺${(state.budget / 1000000000).toFixed(2)} Mr`, trend: '', isPositive: true },
    { label: 'İç Borç Yükü', value: `₺${((state.internalDebt || 3500000000000) / 1000000000).toFixed(2)} Mr`, trend: '', isPositive: false },
    { label: 'Politika Faizi', value: `%${(state.interestRate || 50).toFixed(1)}`, trend: '', isPositive: (state.interestRate || 50) < 30 },
    { label: 'Enflasyon', value: `%${state.inflation.toFixed(1)}`, trend: '', isPositive: state.inflation < 30 },
    { label: 'İşsizlik', value: `%${state.unemployment.toFixed(1)}`, trend: '', isPositive: state.unemployment < 10 },
    { label: 'Büyüme', value: `%${state.gdpGrowth.toFixed(1)}`, trend: '', isPositive: state.gdpGrowth > 0 },
    { label: 'Milli Gelir (GSYH)', value: `$${((state.gdp || 35000000000000) / (state.exchangeRate || 30.1) / 1000000000000).toFixed(2).replace('.', ',')} T`, trend: '', isPositive: true },
    { label: 'USD Kuru', value: `₺${(state.exchangeRate || 30.1).toFixed(2)}`, trend: '', isPositive: (state.exchangeRate || 30.1) < 35 },
    { label: 'Brüt Rezerv', value: `$${(state.reserves || 145).toFixed(1)} Mr`, trend: '', isPositive: true },
    { label: 'Halk Desteği', value: `%${state.publicSupport.toFixed(1)}`, trend: '', isPositive: state.publicSupport > 50 },
  ];

  // Construct mail list
  let mails: any[] = [...(state.inboxMails || [])].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  if (state.activeEventIds && state.activeEventIds.length > 0) {
    state.activeEventIds.forEach(eventId => {
      if (CRISIS_EVENTS[eventId] && !mails.find(m => m.id === eventId)) {
        const ev = CRISIS_EVENTS[eventId];
        mails.unshift({
          id: ev.id,
          sender: ev.sender,
          subject: ev.subject,
          preview: ev.message.substring(0, 80) + "...",
          date: state.currentDate,
          isRead: false,
          message: ev.message,
          type: 'crisis',
          choices: ev.choices,
          isActionRequired: true
        });
      }
    });
  }

  const unreadCount = mails.filter(m => !m.isRead).length;

  const handleMarkAsRead = (id: string) => {
    setState(prev => ({
      ...prev,
      inboxMails: (prev.inboxMails || []).map(m => m.id === id ? { ...m, isRead: true } : m)
    }));
  };

  const handleDeleteMail = (id: string) => {
    setState(prev => ({
      ...prev,
      inboxMails: (prev.inboxMails || []).filter(m => m.id !== id)
    }));
    if (selectedMail?.id === id) {
      setSelectedMail(null);
    }
  };

  const handleClearAllMails = () => {
    setState(prev => ({
      ...prev,
      inboxMails: (prev.inboxMails || []).filter(m => m.isActionRequired) // Only keep action required
    }));
    setSelectedMail(null);
  };

  const handleOpenMail = (mail: any) => {
    setSelectedMail(mail);
    if (!mail.isRead && !mail.isActionRequired) {
      handleMarkAsRead(mail.id);
    }
  };

  const formatEffect = (key: string, val: any, currentState: GameState) => {
    const formatNum = (num: number) => new Intl.NumberFormat('tr-TR', { notation: "compact", maximumFractionDigits: 1 }).format(num);
    const formatPerc = (num: number) => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 2 }).format(num);
    
    if (key === 'sociologyDelta') {
      const socMap: Record<string, string> = { birthRate: 'Doğum Oranı', womenEmployment: 'Kadın İstihdamı', traditionalMarriageRate: 'Geleneksel Evlilik', divorceRate: 'Boşanma Oranı', avgHouseholdSize: 'Hane Halkı Büyüklüğü', ruralPopulation: 'Kırsal Nüfus' };
      return Object.entries(val).map(([k, amount]) => `${socMap[k] || k}: ${formatPerc((currentState.sociology as any)?.[k] || 0)} → ${formatPerc(Math.max(0, ((currentState.sociology as any)?.[k] || 0) + (amount as number)))}`).join(', ');
    }
    if (key === 'psychologyDelta') {
      const psyMap: Record<string, string> = { generalHappiness: 'Genel Mutluluk', futureHope: 'Gelecek Umudu', stressLevel: 'Stres Seviyesi', politicalPolarization: 'Kutuplaşma', trustInJustice: 'Adalete Güven' };
      return Object.entries(val).map(([k, amount]) => `${psyMap[k] || k}: ${formatPerc((currentState.psychology as any)?.[k] || 0)} → ${formatPerc(Math.min(100, Math.max(0, ((currentState.psychology as any)?.[k] || 0) + (amount as number))))}`).join(', ');
    }

    if (key === 'gradualEffectsDelta') {
      const effectNameMap: Record<string, string> = { publicSupport: 'Halk Desteği', budget: 'Bütçe', reserves: 'Rezervler', gdpGrowth: 'Büyüme', stability: 'İstikrar', socialTension: 'Sosyal Tansiyon', inflation: 'Enflasyon', sociologyDelta: 'Sosyoloji', psychologyDelta: 'Psikoloji' };
      const socMap: Record<string, string> = { birthRate: 'Doğum Oranı', womenEmployment: 'Kadın İstihdamı', traditionalMarriageRate: 'Geleneksel Evlilik', divorceRate: 'Boşanma Oranı', avgHouseholdSize: 'Hane', ruralPopulation: 'Kırsal' };
      const psyMap: Record<string, string> = { generalHappiness: 'Mutluluk', futureHope: 'Umut', stressLevel: 'Stres', politicalPolarization: 'Kutuplaşma', trustInJustice: 'Adalet' };
      
      return (val as any[]).map(e => `[${e.durationMonths} Ay Boyunca Aylık] ` + Object.entries(e.effects).map(([ek, ev]) => {
        if (ek === 'sociologyDelta') {
          return 'Sosyoloji: ' + Object.entries(ev as Record<string,number>).map(([sk, sv]) => `${socMap[sk] || sk} ${sv > 0 ? '+' : ''}${sv}`).join(', ');
        }
        if (ek === 'psychologyDelta') {
          return 'Psikoloji: ' + Object.entries(ev as Record<string,number>).map(([sk, sv]) => `${psyMap[sk] || sk} ${sv > 0 ? '+' : ''}${sv}`).join(', ');
        }
        return `${effectNameMap[ek] || ek}: ${Number(ev) > 0 ? '+' : ''}${ev}`;
      }).join(' | ')).join(' || ');
    }

    if (key === 'taxRatesDelta') {
      const taxNameMap: Record<string, string> = { income: 'Gelir', corporate: 'Kurumlar', vat: 'KDV', ozt: 'ÖTV', wealth: 'Servet' };
      return Object.entries(val).map(([taxId, amount]) => `${taxNameMap[taxId] || taxId} Vergisi: %${formatPerc(currentState.taxRates?.[taxId] || 0)} → %${formatPerc(Math.max(0, (currentState.taxRates?.[taxId] || 0) + (amount as number)))}`).join(', ');
    }
    if (key === 'minimumWageDelta') {
      const perc = (val as number) / 100;
      const newMw = Math.round((currentState.minimumWage || 28000) * (1 + perc));
      const newPen = Math.round((currentState.pension || 20000) * (1 + perc));
      const newCiv = Math.round((currentState.civilServantSalary || 60000) * (1 + perc));
      return `Maaşlara Zam (+%${formatPerc(val as number)}): Asgari ${formatNum(currentState.minimumWage || 28000)}₺ → ${formatNum(newMw)}₺ | Emekli ${formatNum(currentState.pension || 20000)}₺ → ${formatNum(newPen)}₺ | Memur ${formatNum(currentState.civilServantSalary || 60000)}₺ → ${formatNum(newCiv)}₺`;
    }
    if (key === 'monthlyMoneyPrintingDelta') {
      return `Para Basımı: ${formatNum(currentState.monthlyMoneyPrinting || 0)}₺ → ${formatNum(Math.max(0, (currentState.monthlyMoneyPrinting || 0) + (val as number)))}₺`;
    }
    if (key === 'budget') return `Bütçe: ${formatNum(currentState.budget)}₺ → ${formatNum(currentState.budget + val)}₺`;
    if (key === 'reserves') return `Rezervler: ${formatPerc(currentState.reserves || 0)} Milyar $ → ${formatPerc((currentState.reserves || 0) + val)} Milyar $`;
    if (key === 'gdpGrowth') return `Büyüme: %${formatPerc(currentState.gdpGrowth || 0)} → %${formatPerc((currentState.gdpGrowth || 0) + val)}`;
    if (key === 'inflation') return `Enflasyon: %${formatPerc(currentState.inflation)} → %${formatPerc(currentState.inflation + val)}`;
    if (key === 'publicSupport') return `Halk Desteği: %${formatPerc(currentState.publicSupport)} → %${formatPerc(Math.min(100, Math.max(0, currentState.publicSupport + val)))}`;
    if (key === 'stability') return `İstikrar: %${formatPerc(currentState.stability)} → %${formatPerc(Math.min(100, Math.max(0, currentState.stability + val)))}`;
    if (key === 'socialTension') return `Sosyal Tansiyon: %${formatPerc(currentState.socialTension)} → %${formatPerc(Math.min(100, Math.max(0, currentState.socialTension + val)))}`;
    if (key === 'authority') return `Otorite: %${formatPerc(currentState.authority)} → %${formatPerc(Math.min(100, Math.max(0, currentState.authority + val)))}`;
    if (key === 'internalDebt') return `İç Borç: ${formatNum(currentState.internalDebt)}₺ → ${formatNum(currentState.internalDebt + val)}₺`;
    if (key === 'interestRate') return `Faiz Oranı: %${formatPerc(currentState.interestRate)} → %${formatPerc(currentState.interestRate + val)}`;
    if (key === 'exchangeRate') return `Döviz Kuru: ${formatPerc(currentState.exchangeRate || 0)}₺ → ${formatPerc((currentState.exchangeRate || 0) + val)}₺`;
    return null;
  };

  const handleChoiceClick = (choice: any, eventId: string) => {
    setState(prev => ({
      ...prev,
      selectedEventChoices: {
        ...(prev.selectedEventChoices || {}),
        [eventId]: choice.id
      }
    }));
  };


  return (
    <div className="flex flex-col h-full overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 pb-2 shrink-0">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Gelen Kutusu
            {unreadCount > 0 && (
               <span className="bg-indigo-500 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                 {unreadCount} Yeni
               </span>
            )}
          </h2>
          <p className="text-slate-400 mt-1">Devlet İletişim Ağı ve Raporlar</p>
        </div>

        {/* Selected KPI Cards (Reduced to fit better) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4 mb-2">
          {stats.slice(0, 5).map((stat, i) => (
            <div key={i} className="bg-slate-800 p-3 rounded-lg border border-slate-700 shadow-md">
              <h3 className="text-xs font-medium text-slate-400 mb-1 truncate">{stat.label}</h3>
              <span className="text-lg font-bold text-white truncate block">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-6 pt-2 min-h-0">
        <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl h-full flex flex-col overflow-hidden">
          {/* Email Toolbar */}
          <div className="p-4 border-b border-slate-700 flex items-center justify-between bg-slate-900/40 shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleClearAllMails}
                className="text-slate-400 hover:text-red-400 transition-colors flex items-center gap-2 text-sm font-medium"
                title="Tümünü Temizle"
              >
                <Trash2 size={16} />
                <span className="hidden md:inline">Tümünü Temizle</span>
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="text" 
                placeholder="Posta ara..." 
                className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-1.5 text-sm text-slate-200 outline-none focus:border-indigo-500 transition-colors w-64"
              />
            </div>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Email List */}
            <div className={`${selectedMail ? 'hidden md:flex' : 'flex'} w-full md:w-2/5 lg:w-1/3 flex-col border-r border-slate-700 overflow-y-auto`}>
              {mails.map((mail, i) => (
                <div 
                  key={mail.id} 
                  onClick={() => handleOpenMail(mail)} 
                  className={`p-4 border-b border-slate-700/50 cursor-pointer transition-colors ${selectedMail?.id === mail.id ? 'bg-indigo-900/30 border-l-2 border-l-indigo-500' : 'hover:bg-slate-700/30 border-l-2 border-l-transparent'} ${mail.type === 'crisis' ? 'bg-amber-900/10 hover:bg-amber-900/20' : ''}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-sm font-semibold truncate pr-2 flex items-center gap-1 ${mail.isRead ? 'text-slate-400' : (mail.type === 'crisis' ? 'text-amber-400' : 'text-slate-200')}`}>
                      {mail.type === 'crisis' && <AlertTriangle size={14} />}
                      {mail.sender}
                    </span>
                    <span className="text-xs text-slate-500 shrink-0">
                      {mail.date.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' })}
                    </span>
                  </div>
                  <h4 className={`text-sm mb-1 truncate ${mail.isRead ? 'text-slate-400 font-medium' : (mail.type === 'crisis' ? 'text-amber-300 font-bold' : 'text-slate-200 font-bold')}`}>
                    {mail.subject}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {mail.preview}
                  </p>
                </div>
              ))}
            </div>

            {/* Email Reading Pane */}
            <div className={`${!selectedMail ? 'hidden md:flex' : 'flex'} flex-1 flex-col bg-slate-800/50 overflow-y-auto`}>
              {selectedMail ? (
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-slate-700 shrink-0">
                    <div className="flex justify-between items-start mb-4">
                      <h2 className="text-xl font-bold text-white">{selectedMail.subject}</h2>
                      <div className="flex gap-2">
                        {!selectedMail.isActionRequired && (
                          <button 
                            onClick={() => handleDeleteMail(selectedMail.id)}
                            className="text-slate-400 hover:text-red-400 p-1 transition-colors"
                            title="Sil"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-indigo-900/50 flex items-center justify-center text-indigo-400 font-bold border border-indigo-700/30">
                          {selectedMail.sender.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-200">{selectedMail.sender}</p>
                          <p className="text-xs text-slate-500">cumhurbaskanligi@gov.tr adresine</p>
                        </div>
                      </div>
                      <span className="text-sm text-slate-400">
                        {selectedMail.date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 text-slate-300 text-sm leading-relaxed whitespace-pre-wrap flex-1">
                    {selectedMail.message}
                    
                    {selectedMail.choices && selectedMail.choices.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-slate-700">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                          <AlertTriangle size={18} className="text-amber-500" />
                          Kararınız Bekleniyor
                        </h4>
                        <div className="grid gap-3">
                          {selectedMail.choices.map((choice: any) => {
                            const minId = getEventMinisterId(selectedMail.id);
                            const delegation = minId ? state.ministryDelegation?.[minId] : undefined;
                            const settings = minId ? state.ministryDelegationSettings?.[minId] : undefined;
                            const ministerHandlesEvent = minId && (delegation === 'full' || (delegation === 'partial' && settings?.eventAuthority === 'minister'));
                            const ministerChoiceId = getMinisterChoiceForEvent(selectedMail.id);
                            const isExplicitlySelected = state.selectedEventChoices?.[selectedMail.id] === choice.id;
                            const isMinisterIntended = !state.selectedEventChoices?.[selectedMail.id] && ministerHandlesEvent && ministerChoiceId === choice.id;
                            
                            let borderClass = "border-slate-600";
                            let bgClass = "bg-slate-800 hover:bg-slate-700";
                            if (isExplicitlySelected) {
                              borderClass = "border-blue-500";
                              bgClass = "bg-blue-900/30";
                            } else if (isMinisterIntended) {
                              borderClass = "border-emerald-500 border-dashed";
                              bgClass = "bg-emerald-900/20";
                            }

                            return (
                              <button
                                key={choice.id}
                                onClick={() => handleChoiceClick(choice, selectedMail.id)}
                                className={`p-4 border rounded-lg text-left transition-colors flex flex-col justify-center group relative overflow-visible ${borderClass} ${bgClass}`}
                              >
                                {isMinisterIntended && (
                                  <div className="absolute -top-3 right-4 bg-emerald-900 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-700">
                                    Bakanın Planladığı Karar
                                  </div>
                                )}
                                {isExplicitlySelected && (
                                  <div className="absolute -top-3 right-4 bg-blue-900 text-blue-400 text-[10px] px-2 py-0.5 rounded border border-blue-700">
                                    Seçiminiz (Sonraki Ay Uygulanacak)
                                  </div>
                                )}
                                <div className="flex items-center justify-between w-full">
                                  <span className="text-slate-200 font-medium pr-4">{choice.label}</span>
                                  <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">{'→'}</span>
                                </div>
                                {choice.effects && (
                                  <div className="hidden group-hover:flex flex-col mt-4 pt-3 border-t border-slate-600/50 text-xs gap-1.5 w-full">
                                    <span className="text-slate-400 font-semibold mb-1 uppercase tracking-wider">Tahmini Etkiler:</span>
                                    {Object.entries(choice.effects)
                                      .filter(([k]) => k !== 'news' && k !== 'countryRelations' && k !== 'nextEventId')
                                      .map(([k, v]) => {
                                        const text = formatEffect(k, v, state);
                                        if (!text) return null;
                                        const isNegativeEffect = (typeof v === 'number') 
                                          ? (v < 0 ? !['inflation', 'internalDebt', 'socialTension'].includes(k) : ['inflation', 'internalDebt', 'socialTension'].includes(k)) 
                                          : false;
                                        return (
                                          <div key={k} className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${isNegativeEffect ? 'bg-red-400' : 'bg-emerald-400'}`} />
                                            <span className="text-slate-300">{text}</span>
                                          </div>
                                        );
                                      })}
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-6 text-center">
                  <Mail size={48} className="mb-4 text-slate-600" />
                  <p className="text-lg font-medium">Okunacak posta seçin</p>
                  <p className="text-sm">Gelen kutunuzdaki mesajları görüntülemek için sol taraftaki listeden bir posta seçin.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
