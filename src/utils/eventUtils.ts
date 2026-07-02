import { CRISIS_EVENTS } from "../data/crisisEvents";
import { GameState } from "../types";

export function getMinistryIdFromSender(sender: string): string | null {
  if (!sender) return null;
  const s = sender.toLowerCase();
  if (s.includes('dışişleri') || s.includes('mit') || s.includes('istihbarat')) return 'disisleri';
  if (s.includes('maliye') || s.includes('hazine') || s.includes('ekonomi') || s.includes('merkez bankası') || s.includes('bddk') || s.includes('spk') || s.includes('borsa') || s.includes('bankalar') || s.includes('tüsiad') || s.includes('bütçe')) return 'maliye';
  if (s.includes('i̇çişleri') || s.includes('içişleri') || s.includes('emniyet') || s.includes('mali şube')) return 'icisleri';
  if (s.includes('savunma')) return 'savunma';
  if (s.includes('adalet') || s.includes('mahkeme')) return 'adalet';
  if (s.includes('eğitim')) return 'egitim';
  if (s.includes('sağlık')) return 'saglik';
  if (s.includes('çalışma') || s.includes('sosyal güvenlik') || s.includes('tisk')) return 'calisma';
  if (s.includes('sanayi') || s.includes('ticaret') || s.includes('ihracat') || s.includes('tobb')) return 'sanayi';
  if (s.includes('aile') || s.includes('sosyal hizmetler')) return 'aile';
  if (s.includes('tarım')) return 'tarim';
  if (s.includes('iletişim') || s.includes('siyasi')) return 'iletisim';
  return null;
}

export function getEventMinisterId(eventId: string): string | null {
  const ev = CRISIS_EVENTS[eventId];
  if (!ev) return null;
  return getMinistryIdFromSender(ev.sender);
}

export function getMinisterChoiceForEvent(eventId: string): string | null {
  const ev = CRISIS_EVENTS[eventId];
  if (!ev || !ev.choices) return null;
  return ev.choices[0].id;
}

export function applyEventChoice(prev: GameState, choice: any, eventId: string): GameState {
  let newCountryRels = { ...(prev.countryRelations || {}) };
  if (choice.effects?.countryRelations) {
    Object.entries(choice.effects.countryRelations).forEach(([country, val]) => {
       newCountryRels[country] = (newCountryRels[country] || 0) + Number(val);
    });
  }
  
  const newCompleted = [...(prev.completedEventIds || [])];
  let completedMail: any = null;
  let newActiveEventIds = [...(prev.activeEventIds || [])];
  
  if (eventId) {
    newCompleted.push(eventId);
    newActiveEventIds = newActiveEventIds.filter(id => id !== eventId);
    
    // Create a completed record for the inbox
    if (CRISIS_EVENTS[eventId]) {
       const ev = CRISIS_EVENTS[eventId];
       completedMail = {
         id: ev.id + "_completed_" + Date.now(),
         sender: ev.sender,
         subject: ev.subject + " (Karar Verildi)",
         preview: ev.message.substring(0, 50) + "...",
         date: prev.currentDate,
         isRead: true, // Marked as read since we just interacted
         message: `${ev.message}\n\n=================================\nKARARINIZ: ${choice.label}\n=================================`,
         type: 'info'
       };
    }
  }

  let newPendingNextEventIds = [...(prev.pendingNextEventIds || [])];
  if (choice.nextEventId) {
    newPendingNextEventIds.push({
      id: choice.nextEventId,
      delay: choice.nextEventId.startsWith("ev_inf_") ? 0 : 1 // Next turn for inflation, 2 months for others
    });
  }

  let newState = {
    ...prev,
    activeEventIds: newActiveEventIds,
    inboxMails: completedMail ? [completedMail, ...(prev.inboxMails || [])] : prev.inboxMails,
    pendingNextEventIds: newPendingNextEventIds,
    completedEventIds: newCompleted,
    countryRelations: newCountryRels,
    notifications: [
      ...(prev.notifications || []),
      {
        id: `choice-${Date.now()}-${Math.random()}`,
        title: "Karar Uygulandı",
        message: `"${choice.label}" yönünde karar alındı. Etkileri yansıdı.`,
        type: "success"
      },
      ...(choice.effects?.news || []).map((n: any, idx: number) => ({
         id: `news-${Date.now()}-${idx}-${Math.random()}`,
         title: n.title,
         message: n.message,
         type: n.type
      }))
    ]
  };
  
  if (choice.effects) {
    Object.entries(choice.effects).forEach(([key, val]) => {
       if (key === 'taxRatesDelta') {
         newState.taxRates = { ...newState.taxRates };
         Object.entries(val as Record<string, number>).forEach(([taxId, amount]) => {
           newState.taxRates[taxId] = Math.max(0, (newState.taxRates[taxId] || 0) + amount);
         });
       } else if (key === 'sociologyDelta') {
         newState.sociology = { ...newState.sociology } as any;
         Object.entries(val as Record<string, number>).forEach(([k, amount]) => {
           (newState.sociology as any)[k] = Math.max(0, ((newState.sociology as any)[k] || 0) + amount);
         });
       } else if (key === 'psychologyDelta') {
         newState.psychology = { ...newState.psychology } as any;
         Object.entries(val as Record<string, number>).forEach(([k, amount]) => {
           (newState.psychology as any)[k] = Math.min(100, Math.max(0, ((newState.psychology as any)[k] || 0) + amount));
         });
       } else if (key === 'minimumWageDelta') { // Percentage change
         const perc = (val as number) / 100;
         newState.minimumWage = Math.round((newState.minimumWage || 28000) * (1 + perc));
         newState.pension = Math.round((newState.pension || 20000) * (1 + perc));
         newState.civilServantSalary = Math.round((newState.civilServantSalary || 60000) * (1 + perc));
       } else if (key === 'monthlyMoneyPrintingDelta') {
         newState.monthlyMoneyPrinting = Math.max(0, (newState.monthlyMoneyPrinting || 0) + (val as number));
       } else if (key === 'gradualEffectsDelta') {
         newState.gradualEffects = [...(newState.gradualEffects || [])];
         (val as any[]).forEach((effectObj: any) => {
           newState.gradualEffects!.push({
             id: `gradual-${Date.now()}-${Math.random()}`,
             remainingMonths: effectObj.durationMonths,
             effects: effectObj.effects
           });
         });
       } else if (typeof val === 'number' && key !== 'countryRelations' && key !== 'news') {
         if (key === 'publicSupport' || key === 'stability' || key === 'authority') {
           (newState as any)[key] = Math.min(100, Math.max(0, ((newState as any)[key] || 0) + val));
         } else {
           (newState as any)[key] = ((newState as any)[key] || 0) + val;
         }
       }
    });
  }

  return newState;
}
