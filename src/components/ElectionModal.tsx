import React, { useState, useEffect } from 'react';
import { GameState } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Vote, Trophy, AlertTriangle } from 'lucide-react';

interface ElectionModalProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function ElectionModal({ state, setState }: ElectionModalProps) {
  const [animating, setAnimating] = useState(true);
  const [displayVotes, setDisplayVotes] = useState({
    iktidar: 0,
    cumhuriyet: 0,
    milliyetci: 0,
    diger: 0
  });

  const results = state.lastElectionResults || {
    iktidar: 40,
    cumhuriyet: 30,
    milliyetci: 20,
  };
  const diger = Math.max(0, 100 - (results.iktidar + results.cumhuriyet + results.milliyetci));
  
  const termLimit = state.politicalLaws?.cumhurbaskaniDonemSiniri ?? 2;
  const currentTerms = state.presidentTermCount ?? 2;
  const canRun = termLimit === 0 || currentTerms < termLimit;
  
  const isWinner = canRun && results.iktidar > results.cumhuriyet && results.iktidar > results.milliyetci;

  useEffect(() => {
    let currentStep = 0;
    const steps = 50;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);

      setDisplayVotes({
        iktidar: results.iktidar * easeOutQuart,
        cumhuriyet: results.cumhuriyet * easeOutQuart,
        milliyetci: results.milliyetci * easeOutQuart,
        diger: diger * easeOutQuart,
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setAnimating(false);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleContinue = () => {
    if (!isWinner) {
      setState(s => ({ ...s, gameOver: true, showElectionScreen: false }));
    } else {
      // Set next election date
      const nextElec = new Date(state.currentDate);
      const genelSecimSuresi = state.politicalLaws?.genelSecimSuresi || 5;
      nextElec.setFullYear(nextElec.getFullYear() + genelSecimSuresi);
      
      setState(s => ({ 
        ...s, 
        showElectionScreen: false,
        nextElectionDate: nextElec,
        presidentTermCount: (s.presidentTermCount ?? 2) + 1
      }));
    }
  };

  const chartData = [
    { name: 'İktidar Partisi', oy: parseFloat(displayVotes.iktidar.toFixed(1)), seats: results.iktidarSeats || 0, color: '#f59e0b' },
    { name: 'Cumhuriyet Partisi', oy: parseFloat(displayVotes.cumhuriyet.toFixed(1)), seats: results.cumhuriyetSeats || 0, color: '#ef4444' },
    { name: 'Milliyetçi Parti', oy: parseFloat(displayVotes.milliyetci.toFixed(1)), seats: results.milliyetciSeats || 0, color: '#3b82f6' },
    { name: 'Diğer', oy: parseFloat(displayVotes.diger.toFixed(1)), seats: results.digerSeats || 0, color: '#64748b' },
  ].sort((a, b) => b.oy - a.oy);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-slate-900 border-2 border-slate-700 rounded-2xl w-full max-w-3xl overflow-hidden relative shadow-2xl flex flex-col my-auto">
        <div className="bg-slate-800 p-6 text-center border-b border-slate-700 flex flex-col items-center">
          <Vote size={48} className="text-amber-500 mb-2" />
          <h2 className="text-3xl font-bold text-white tracking-tight">Genel Seçim Sonuçları</h2>
          <p className="text-slate-400 mt-2">{state.currentDate.getFullYear()} Yılı Seçimleri (Baraj: %{state.politicalLaws?.secimBaraji ?? 7})</p>
        </div>

        <div className="p-8 flex flex-col items-center gap-6">
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }} layout="vertical">
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={150} tick={{ fill: '#cbd5e1', fontSize: 14, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '0.5rem', color: '#f8fafc' }}
                  formatter={(value: any, name: string, props: any) => {
                    return [`%${value} (${props.payload.seats} MV)`, 'Oy Oranı & Koltuk'];
                  }}
                />
                <Bar dataKey="oy" radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#fff', formatter: (v: number) => `%${v.toFixed(1)}` }}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {!animating && (
            <div className={`p-4 w-full rounded-xl flex items-center gap-4 ${isWinner ? 'bg-emerald-900/30 border border-emerald-500/50 text-emerald-200' : 'bg-red-900/30 border border-red-500/50 text-red-200'}`}>
              {isWinner ? <Trophy size={32} className="text-emerald-400" /> : <AlertTriangle size={32} className="text-red-400" />}
              <div>
                <h3 className="font-bold text-xl">{isWinner ? 'Seçimi Kazandınız!' : (!canRun ? 'Aday Olamadınız!' : 'Seçimi Kaybettiniz!')}</h3>
                <p className="opacity-80">
                  {isWinner ? 'Halk size olan güvenini tazeledi. Önümüzdeki dönem boyunca ülkeyi yönetmeye devam edeceksiniz.' : (!canRun ? `Mevcut yasalara göre Cumhurbaşkanı en fazla ${termLimit} dönem görev yapabilir. Dönem sınırına takıldığınız için seçime giremediniz ve partiniz seçimi kaybetti. Oyun bitti.` : 'Halk yeni bir yönetim tercih etti. İktidarı devrediyorsunuz. Oyun bitti.')}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-slate-800 border-t border-slate-700 flex justify-end">
          <button
            onClick={handleContinue}
            disabled={animating}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium rounded-lg transition-colors"
          >
            {isWinner ? 'Devam Et' : 'Oyunu Bitir'}
          </button>
        </div>
      </div>
    </div>
  );
}
