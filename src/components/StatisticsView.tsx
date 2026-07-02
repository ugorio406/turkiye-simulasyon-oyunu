import React, { useState } from 'react';
import { GameState } from '../types';
import { HeartPulse, GraduationCap, Zap, TreePine, Globe, ShieldCheck, BarChart2, Users, Brain, Compass, Activity, Smile, Sun, Smartphone, Scale, PieChart as PieChartIcon } from 'lucide-react';
import { getTuikSurveys } from '../utils/tuikSurveys';
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar, AreaChart, Area,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

interface StatisticsViewProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

export function StatisticsView({ state, setState }: StatisticsViewProps) {
  const [activeMainTab, setActiveMainTab] = useState<'indicators' | 'surveys' | 'sociology' | 'psychology' | 'political'>('indicators');
  const [activeIndicatorCat, setActiveIndicatorCat] = useState(0);

  const stats = state.statistics || {
      lifeExpectancy: 78.6, infantMortality: 9.2, doctorPerCapita: 2.2, hospitalBedCapacity: 28, generalHealthIndex: 65,
      literacyRate: 97.4, pisaScores: 468, universityQualityIndex: 45, rdSpendingGdp: 1.09, innovationIndex: 40,
      internetAccessRate: 85, fiberInfrastructure: 30, cleanEnergyUsage: 54, technologyExport: 3.2, publicTransportEfficiency: 60,
      greenSpacePerCapita: 6.5, airQualityIndex: 45, recyclingRate: 22, disasterReadiness: 35, housingAffordability: 40,
      humanDevelopmentIndex: 0.838, genderEqualityIndex: 55, pressFreedomIndex: 30, culturalConsumption: 25, sportingSuccess: 50,
      crimeRate: 4.2, justiceEfficiency: 40, transparencyIndex: 35, socialTrust: 20, civicParticipation: 15,
  };

  const categories = [
    { title: 'Sağlık ve Yaşam', icon: <HeartPulse className="w-5 h-5 text-rose-400" />, items: [ { label: 'Yaşam Beklentisi (Yıl)', key: 'lifeExpectancy' }, { label: 'Bebek Ölüm Oranı (Binde)', key: 'infantMortality' }, { label: 'Kişi Başına Düşen Doktor (Bin Kişide)', key: 'doctorPerCapita' }, { label: 'Hastane Yatak Kapasitesi', key: 'hospitalBedCapacity' }, { label: 'Genel Sağlık Endeksi', key: 'generalHealthIndex' } ] },
    { title: 'Eğitim ve Bilim', icon: <GraduationCap className="w-5 h-5 text-blue-400" />, items: [ { label: 'Okuma Yazma Oranı (%)', key: 'literacyRate' }, { label: 'PISA Eğitim Skoru', key: 'pisaScores' }, { label: 'Üniversite Kalite Endeksi', key: 'universityQualityIndex' }, { label: 'AR-GE Harcamaları / GSYH (%)', key: 'rdSpendingGdp' }, { label: 'İnovasyon ve Patent Endeksi', key: 'innovationIndex' } ] },
    { title: 'Teknoloji ve Altyapı', icon: <Zap className="w-5 h-5 text-amber-400" />, items: [ { label: 'İnternete Erişim Oranı (%)', key: 'internetAccessRate' }, { label: 'Fiber Altyapı Yaygınlığı', key: 'fiberInfrastructure' }, { label: 'Temiz Enerji Oranı (%)', key: 'cleanEnergyUsage' }, { label: 'Yüksek Teknoloji İhracatı (%)', key: 'technologyExport' }, { label: 'Toplu Taşıma Verimliliği', key: 'publicTransportEfficiency' } ] },
    { title: 'Çevre ve Şehircilik', icon: <TreePine className="w-5 h-5 text-emerald-400" />, items: [ { label: 'Kişi Başına Yeşil Alan (m²)', key: 'greenSpacePerCapita' }, { label: 'Hava Kalitesi Endeksi', key: 'airQualityIndex' }, { label: 'Geri Dönüşüm Oranı (%)', key: 'recyclingRate' }, { label: 'Afetlere Hazırlık', key: 'disasterReadiness' }, { label: 'Konut Erişilebilirliği', key: 'housingAffordability' } ] },
    { title: 'İnsan Hakları', icon: <Globe className="w-5 h-5 text-indigo-400" />, items: [ { label: 'İnsani Gelişme Endeksi', key: 'humanDevelopmentIndex' }, { label: 'Toplumsal Cinsiyet Eşitliği', key: 'genderEqualityIndex' }, { label: 'Basın Özgürlüğü Skoru', key: 'pressFreedomIndex' }, { label: 'Kültürel Tüketim', key: 'culturalConsumption' }, { label: 'Uluslararası Sportif Başarı', key: 'sportingSuccess' } ] },
    { title: 'Güvenlik ve Adalet', icon: <ShieldCheck className="w-5 h-5 text-purple-400" />, items: [ { label: 'Genel Suç Oranı (100binde)', key: 'crimeRate' }, { label: 'Yargı Verimliliği', key: 'justiceEfficiency' }, { label: 'Şeffaflık Endeksi', key: 'transparencyIndex' }, { label: 'Toplumsal Güven (%)', key: 'socialTrust' }, { label: 'Sivil Katılım (%)', key: 'civicParticipation' } ] }
  ];

  // --- Sosyoji Veri setleri ---
  const soc = state.sociology || { birthRate: 1.51, womenEmployment: 36.3, traditionalMarriageRate: 60.1, divorceRate: 11.4, avgHouseholdSize: 3.1, ruralPopulation: 7.0, educationLevels: { middleSchoolAndBelow: 48.0, highSchool: 28.0, university: 24.0 } };
  const psy = state.psychology || { generalHappiness: 42.5, futureHope: 38.0, stressLevel: 75.2, politicalPolarization: 82.1, trustInJustice: 35.4, youthAnxiety: 78.9, socialMediaAddiction: 68.5, nationalPride: 70.0 };
  const pol = state.politicalProfile || { conservatism: 45.0, nationalism: 55.0, liberalism: 25.0, socialDemocracy: 30.0, authoritarianism: 40.0, secularism: 60.0 };

  const ageData = [ { name: '0-14', value: soc.birthRate > 2.0 ? 30 : soc.birthRate > 1.5 ? 22 : 18, color: '#3b82f6' }, { name: '15-24', value: 15, color: '#10b981' }, { name: '25-64', value: 53, color: '#f59e0b' }, { name: '65+', value: soc.birthRate > 2.0 ? 8 : soc.birthRate > 1.5 ? 10 : 14, color: '#6366f1' } ];
  const householdData = [ { size: '1 Kişi', yuzde: soc.avgHouseholdSize < 2.5 ? 28 : soc.avgHouseholdSize < 3.0 ? 22 : 15 }, { size: '2 Kişi', yuzde: 25.1 }, { size: '3-4 Kişi', yuzde: 41.5 }, { size: '5+ Kişi', yuzde: soc.avgHouseholdSize > 4.0 ? 35 : soc.avgHouseholdSize > 3.0 ? 18.4 : 10.0 } ];
  const maritalData = [ { name: 'Hiç Evlenmemiş', value: 100 - soc.traditionalMarriageRate - soc.divorceRate, color: '#64748b' }, { name: 'Evli', value: soc.traditionalMarriageRate, color: '#ef4444' }, { name: 'Boşanmış/Dul', value: soc.divorceRate, color: '#334155' } ];
  const currentEdu = soc.educationLevels || { middleSchoolAndBelow: 48, highSchool: 28, university: 24 };
  const educationData = [ { name: 'Ortaokul/altı', value: currentEdu.middleSchoolAndBelow, color: '#f43f5e' }, { name: 'Lise/Mesleki', value: currentEdu.highSchool, color: '#8b5cf6' }, { name: 'Yüksek', value: currentEdu.university, color: '#0ea5e9' } ];
  const employmentData = [ { name: 'Hizmet', value: 58, color: '#ec4899' }, { name: 'Sanayi', value: 28, color: '#f97316' }, { name: 'Tarım', value: 14, color: '#84cc16' } ];
  const happinessData = [ { name: 'Mutlu', value: psy.generalHappiness, color: '#10b981' }, { name: 'Nötr', value: Math.max(0, 100 - psy.generalHappiness - (psy.stressLevel / 2)), color: '#fbbf24' }, { name: 'Mutsuz', value: Math.min(100, (psy.stressLevel / 2)), color: '#ef4444' } ];
  const futureHopeData = [ { name: 'Umutlu', value: psy.futureHope, color: '#3b82f6' }, { name: 'Karamsar', value: 100 - psy.futureHope, color: '#64748b' } ];
  const stressData = [ { status: 'Stres', oran: psy.stressLevel }, { status: 'Sakinlik', oran: 100 - psy.stressLevel } ];
  const polarizationData = [ { name: 'Kutuplaşmış', value: psy.politicalPolarization, color: '#8b5cf6' }, { name: 'Ilımlı', value: 100 - psy.politicalPolarization, color: '#2dd4bf' } ];
  const youthAnxietyData = [ { category: 'Ekonomi', value: psy.youthAnxiety * 0.5 }, { category: 'Gelecek', value: psy.youthAnxiety * 0.3 }, { category: 'Baskı', value: psy.youthAnxiety * 0.2 }, { category: 'Rahat', value: 100 - psy.youthAnxiety } ];
  const socialMediaData = [ { time: '0-2s', value: 100 - psy.socialMediaAddiction }, { time: '2-5s', value: psy.socialMediaAddiction * 0.4 }, { time: '5+s', value: psy.socialMediaAddiction * 0.6 } ];
  const radarData = [ { subject: 'Mutluluk', A: psy.generalHappiness, fullMark: 100 }, { subject: 'Umut', A: psy.futureHope, fullMark: 100 }, { subject: 'Güven', A: psy.trustInJustice, fullMark: 100 }, { subject: 'Gurur', A: psy.nationalPride, fullMark: 100 }, { subject: 'Sakinlik', A: 100 - psy.stressLevel, fullMark: 100 }, { subject: 'Hoşgörü', A: 100 - psy.politicalPolarization, fullMark: 100 } ];
  const politicalRadarData = [ { subject: 'Muhafazakar', A: pol.conservatism, fullMark: 100 }, { subject: 'Milliyetçi', A: pol.nationalism, fullMark: 100 }, { subject: 'Liberal', A: pol.liberalism, fullMark: 100 }, { subject: 'Sos.Dem', A: pol.socialDemocracy, fullMark: 100 }, { subject: 'Otoriter', A: pol.authoritarianism, fullMark: 100 }, { subject: 'Laik', A: pol.secularism, fullMark: 100 } ];

  const fallbackSocHistory = [ { year: '2024', kent: 93.4, kir: 6.6, oran: 88.8, erkek: 72.1, kadin: 35.5, guven: Math.max(0, psy.trustInJustice - 5) } ];
  const socHistory = state.history ? state.history.map((h: any) => ({ year: h.month.substring(0,3), kent: 100 - (h.soc?.ruralPopulation || 6.6), kir: h.soc?.ruralPopulation || 6.6, oran: 90.0 + (h.psy?.socialMediaAddiction || 0) * 0.05, erkek: 72.6, kadin: h.soc?.womenEmployment || 36.3, guven: h.psy?.trustInJustice || 35.4 })) : [];
  const combinedSocHist = [...fallbackSocHistory, ...socHistory].slice(-6);

  const laborForceData = combinedSocHist.map(h => ({ year: h.year, erkek: h.erkek, kadin: h.kadin }));
  if (socHistory.length === 0 || laborForceData[laborForceData.length-1].year !== 'Güncel') laborForceData.push({ year: 'Güncel', erkek: 72.6, kadin: soc.womenEmployment });
  
  const urbanData = combinedSocHist.map(h => ({ year: h.year, kent: h.kent, kir: h.kir }));
  if (socHistory.length === 0 || urbanData[urbanData.length-1].year !== 'Güncel') urbanData.push({ year: 'Güncel', kent: 100 - (soc.ruralPopulation || 6.6), kir: (soc.ruralPopulation || 6.6) });

  const internetData = combinedSocHist.map(h => ({ year: h.year, oran: h.oran }));
  if (socHistory.length === 0 || internetData[internetData.length-1].year !== 'Güncel') internetData.push({ year: 'Güncel', oran: 90.0 });

  const trustJusticeData = combinedSocHist.map(h => ({ year: h.year, guven: h.guven }));
  if (socHistory.length === 0 || trustJusticeData[trustJusticeData.length-1].year !== 'Güncel') trustJusticeData.push({ year: 'Güncel', guven: psy.trustInJustice });

  const surveys = getTuikSurveys(state, stats);

  const TabButton = ({ active, onClick, icon, label }: any) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all ${
        active ? 'bg-indigo-600/90 text-white shadow-md' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
      }`}
    >
      <div className={`${active ? 'text-indigo-200' : 'text-slate-500'}`}>{icon}</div>
      <span className="text-sm">{label}</span>
    </button>
  );

  const ChartCard = ({ title, icon, children }: any) => (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col shadow-sm">
      <h3 className="font-semibold text-slate-300 text-sm mb-3 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-100px)] animate-in fade-in duration-500 overflow-hidden bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50 flex flex-row md:flex-col p-3 md:p-4 shrink-0 overflow-x-auto md:overflow-y-auto hide-scrollbar">
         <h2 className="hidden md:block text-xl font-bold text-slate-100 mb-6 px-2 mt-2 tracking-tight">Veri Merkezi</h2>
         <div className="flex md:flex-col gap-1.5 min-w-max md:min-w-0">
            <TabButton active={activeMainTab === 'indicators'} onClick={() => setActiveMainTab('indicators')} icon={<BarChart2 size={18}/>} label="Genel Göstergeler" />
            <TabButton active={activeMainTab === 'surveys'} onClick={() => setActiveMainTab('surveys')} icon={<PieChartIcon size={18}/>} label="TÜİK Anketleri" />
            
            <div className="hidden md:block my-4 mx-2 border-t border-slate-800" />
            <div className="hidden md:block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Toplumsal Durum</div>
            
            <TabButton active={activeMainTab === 'sociology'} onClick={() => setActiveMainTab('sociology')} icon={<Users size={18}/>} label="Sosyolojik Veriler" />
            <TabButton active={activeMainTab === 'psychology'} onClick={() => setActiveMainTab('psychology')} icon={<Brain size={18}/>} label="Psikolojik Profil" />
            <TabButton active={activeMainTab === 'political'} onClick={() => setActiveMainTab('political')} icon={<Compass size={18}/>} label="Siyasi Profil" />
         </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto bg-slate-950 p-4 lg:p-6 hide-scrollbar relative">
        
        {/* INDICATORS TAB */}
        {activeMainTab === 'indicators' && (
          <div className="flex flex-col xl:flex-row gap-6 h-full">
            {/* Category selector */}
            <div className="w-full xl:w-56 shrink-0 flex xl:flex-col gap-2 overflow-x-auto xl:overflow-y-auto hide-scrollbar pb-2 xl:pb-0">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndicatorCat(idx)}
                  className={`flex items-center gap-3 px-3 py-3 rounded-xl font-medium transition-all text-left whitespace-nowrap xl:whitespace-normal ${
                    activeIndicatorCat === idx 
                      ? 'bg-slate-800 text-white shadow-md border border-slate-700' 
                      : 'bg-transparent text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  <div className="shrink-0">{cat.icon}</div>
                  <span className="text-sm">{cat.title}</span>
                </button>
              ))}
            </div>
            
            {/* Data Table */}
            <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-lg flex flex-col h-full min-h-[400px]">
              <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex justify-between items-center">
                <h3 className="text-base font-semibold text-white flex items-center gap-2">
                  {categories[activeIndicatorCat].icon}
                  {categories[activeIndicatorCat].title}
                </h3>
              </div>
              <div className="overflow-y-auto flex-1 hide-scrollbar">
                <table className="w-full text-left text-sm text-slate-300 border-collapse">
                  <thead className="text-xs uppercase bg-slate-950 text-slate-500 sticky top-0 z-10">
                    <tr>
                      <th className="px-5 py-4 font-semibold border-b border-slate-800 w-1/2">Gösterge</th>
                      <th className="px-5 py-4 text-right font-semibold border-b border-slate-800 w-1/4">Değer</th>
                      <th className="px-5 py-4 font-semibold border-b border-slate-800">Durum</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {categories[activeIndicatorCat].items.map((item, i) => {
                      const value = (stats as any)[item.key] ?? 0;
                      let displayValue = typeof value === 'number' ? (item.key === 'humanDevelopmentIndex' ? value.toFixed(3) : value.toFixed(2)) : value;
                      let visualPercentage = 50;
                      if (item.key === 'pisaScores') visualPercentage = (value / 600) * 100;
                      else if (item.key === 'lifeExpectancy') visualPercentage = ((value - 50) / 40) * 100;
                      else if (item.key === 'humanDevelopmentIndex') visualPercentage = value * 100;
                      else if (item.key === 'infantMortality' || item.key === 'crimeRate') visualPercentage = Math.max(0, 100 - (value * 2));
                      else if (item.key === 'doctorPerCapita') visualPercentage = Math.min(100, value * 20);
                      else visualPercentage = Math.min(100, Math.max(0, value));

                      return (
                        <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                          <td className="px-5 py-4 font-medium text-slate-300">{item.label}</td>
                          <td className="px-5 py-4 text-right font-bold text-indigo-400 font-mono">{displayValue}</td>
                          <td className="px-5 py-4">
                            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-indigo-500" style={{ width: `${visualPercentage}%` }} />
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SURVEYS TAB */}
        {activeMainTab === 'surveys' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {surveys.map((survey, sIdx) => (
              <div key={sIdx} className="bg-slate-900 rounded-xl border border-slate-800 p-5 shadow-sm">
                <h4 className="text-sm font-semibold text-slate-200 mb-4">{survey.question}</h4>
                <div className="space-y-3">
                  {survey.options.map((opt, oIdx) => (
                    <div key={oIdx}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{opt.label}</span>
                        <span className="text-slate-300 font-medium">{opt.percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5 border border-slate-700/30">
                        <div 
                          className={`h-full rounded-full ${oIdx === 0 ? 'bg-blue-500' : oIdx === 1 ? 'bg-indigo-500' : oIdx === 2 ? 'bg-purple-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${opt.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SOCIOLOGY TAB */}
        {activeMainTab === 'sociology' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ChartCard title="Yaş Dağılımı" icon={<span className="w-2 h-2 rounded-full bg-blue-500"/>}>
              <PieChart>
                <Pie data={ageData} innerRadius={60} outerRadius={85} paddingAngle={2} dataKey="value" stroke="none">
                  {ageData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${val}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="Eğitim Durumu" icon={<span className="w-2 h-2 rounded-full bg-rose-500"/>}>
              <PieChart>
                <Pie data={educationData} outerRadius={85} dataKey="value" stroke="none">
                  {educationData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${val}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="İstihdam Sektörleri" icon={<span className="w-2 h-2 rounded-full bg-pink-500"/>}>
              <PieChart>
                <Pie data={employmentData} innerRadius={55} outerRadius={85} paddingAngle={2} dataKey="value" stroke="none">
                  {employmentData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${val}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="Hanehalkı Büyüklüğü" icon={<span className="w-2 h-2 rounded-full bg-orange-500"/>}>
              <BarChart data={householdData} layout="vertical" margin={{ left: 30, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="size" type="category" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${val}`, 'Oran']} />
                <Bar dataKey="yuzde" fill="#f97316" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ChartCard>

            <ChartCard title="Şehirleşme Eğilimi" icon={<span className="w-2 h-2 rounded-full bg-emerald-500"/>}>
              <AreaChart data={urbanData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5}/>
                <XAxis dataKey="year" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v: any) => `%${v}`}/>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="kent" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.2} />
                <Area type="monotone" dataKey="kir" stroke="#10b981" fill="#10b981" fillOpacity={0.1} />
              </AreaChart>
            </ChartCard>
            
            <ChartCard title="Medeni Durum" icon={<span className="w-2 h-2 rounded-full bg-red-500"/>}>
              <PieChart>
                <Pie data={maritalData} outerRadius={85} dataKey="value" stroke="none">
                  {maritalData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${val}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="İnternet Kullanımı" icon={<span className="w-2 h-2 rounded-full bg-cyan-400"/>}>
              <LineChart data={internetData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5} />
                <XAxis dataKey="year" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[40, 100]} tickFormatter={(v: any) => `%${v}`}/>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Line type="monotone" dataKey="oran" stroke="#22d3ee" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartCard>

            <ChartCard title="İşgücüne Katılım" icon={<span className="w-2 h-2 rounded-full bg-violet-500"/>}>
              <BarChart data={laborForceData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5}/>
                <XAxis dataKey="year" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="erkek" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={8} />
                <Bar dataKey="kadin" fill="#ec4899" radius={[2, 2, 0, 0]} barSize={8} />
              </BarChart>
            </ChartCard>
          </div>
        )}

        {/* PSYCHOLOGY TAB */}
        {activeMainTab === 'psychology' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ChartCard title="Genel Profil" icon={<Activity size={16} className="text-indigo-400"/>}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 9 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.4} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
              </RadarChart>
            </ChartCard>

            <ChartCard title="Mutluluk Dağılımı" icon={<Smile size={16} className="text-emerald-400"/>}>
              <PieChart>
                <Pie data={happinessData} innerRadius={60} outerRadius={85} dataKey="value" stroke="none">
                  {happinessData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${Number(val).toFixed(1)}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="Gelecek Umudu" icon={<Sun size={16} className="text-blue-400"/>}>
              <PieChart>
                <Pie data={futureHopeData} outerRadius={85} dataKey="value" stroke="none">
                  {futureHopeData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${Number(val).toFixed(1)}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="Toplumsal Stres" icon={<Activity size={16} className="text-orange-500"/>}>
              <BarChart data={stressData} layout="vertical" margin={{ left: 30, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="status" type="category" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${Number(val).toFixed(1)}`, 'Seviye']} />
                <Bar dataKey="oran" fill="#f97316" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ChartCard>

            <ChartCard title="Siyasi Kutuplaşma" icon={<Users size={16} className="text-purple-400"/>}>
              <PieChart>
                <Pie data={polarizationData} innerRadius={55} outerRadius={85} dataKey="value" stroke="none">
                  {polarizationData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${Number(val).toFixed(1)}`, 'Oran']} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ChartCard>

            <ChartCard title="Adalete Güven" icon={<Scale size={16} className="text-slate-300"/>}>
              <BarChart data={trustJusticeData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5}/>
                <XAxis dataKey="year" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="guven" fill="#94a3b8" radius={[2, 2, 0, 0]} barSize={16} />
              </BarChart>
            </ChartCard>

            <ChartCard title="Gençlik Kaygısı" icon={<Brain size={16} className="text-pink-400"/>}>
              <BarChart data={youthAnxietyData} layout="vertical" margin={{ left: 30, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`%${Number(val).toFixed(1)}`, 'Oran']} />
                <Bar dataKey="value" fill="#f472b6" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ChartCard>

            <ChartCard title="Sosyal Medya" icon={<Smartphone size={16} className="text-cyan-400"/>}>
              <AreaChart data={socialMediaData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.5}/>
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.2} />
              </AreaChart>
            </ChartCard>
          </div>
        )}

        {/* POLITICAL TAB */}
        {activeMainTab === 'political' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChartCard title="İdeolojik Dağılım Haritası" icon={<Compass size={18} className="text-amber-400"/>}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={politicalRadarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar dataKey="A" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.4} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [`${Number(val).toFixed(1)}/100`, 'Eğilim']} />
              </RadarChart>
            </ChartCard>

            <ChartCard title="Siyasi Temel Kavramlar (0-100)" icon={<BarChart2 size={18} className="text-amber-500"/>}>
              <BarChart data={politicalRadarData} layout="vertical" margin={{ left: 40, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} opacity={0.3}/>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="subject" type="category" stroke="#94a3b8" fontSize={11} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#334155', opacity: 0.2}} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} formatter={(val: any) => [Number(val).toFixed(1), 'Skor']} />
                <Bar dataKey="A" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ChartCard>
          </div>
        )}

      </div>
    </div>
  );
}
