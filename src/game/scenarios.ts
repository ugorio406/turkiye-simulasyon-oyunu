import { GameState } from '../types';

export interface ScenarioDef {
    id: string;
    title: string;
    description: string;
    type: 'danger' | 'warning' | 'success' | 'info';
    condition: (state: GameState) => boolean;
}

export const SCENARIOS: ScenarioDef[] = [
    {
        id: 'debt_crisis',
        title: 'İç Borç Krizi',
        description: 'Hazine borçları kritik seviyede. Faiz ve enflasyon üzerinde ağır bir baskı oluşuyor, makro istikrar tehlikede.',
        type: 'danger',
        condition: (s) => (s.internalDebt || 0) > 4500000000000
    },
    {
        id: 'hyperinflation',
        title: 'Hiperenflasyon Sarmalı',
        description: 'Fiyatlama davranışı bozuldu, alım gücü eriyor. Toplumsal stres had safhaya ulaştı.',
        type: 'danger',
        condition: (s) => s.inflation > 80
    },
    {
        id: 'heavy_tax',
        title: 'Ağır Vergi Yükü',
        description: 'Dolaylı vergiler (KDV, ÖTV) tabana yayıldı. Ekonomik büyüme baskılanırken adaletsizlik hissi artıyor.',
        type: 'warning',
        condition: (s) => (s.taxRates?.['tax-kdv'] >= 22 && s.taxRates?.['tax-otv'] >= 45)
    },
    {
        id: 'tax_haven',
        title: 'Vergi Cenneti Yanılgısı',
        description: 'Vergi oranları çok düşük. Kısa vadeli ekonomik coşku yaşanıyor ancak hazine açığı patlamak üzere.',
        type: 'warning',
        condition: (s) => (s.taxRates?.['tax-kdv'] <= 10 && s.taxRates?.['tax-otv'] <= 15)
    },
    {
        id: 'pension_trap',
        title: 'Emeklilik Çıkmazı (Erken Emeklilik)',
        description: 'Genişletilmiş emeklilik hakları (EYT vb.) bütçede devasa delikler açıyor. Fatura genç çalışanların sırtında.',
        type: 'warning',
        condition: (s) => s.implementedPolicyIds.includes('sg-3') && s.budget < 0
    },
    {
        id: 'austerity',
        title: 'Mali Sıkılaşma (Acı Reçete)',
        description: 'Yüksek faiz ve bütçe disiplini devrede. Enflasyon düşüşte ancak büyüme durma noktasına geldi ve işsizlik artıyor.',
        type: 'warning',
        condition: (s) => (s.interestRate || 0) >= 60 && s.budget > 0
    },
    {
        id: 'credit_crunch',
        title: 'Kredi Daralması ve Zombi Şirketler',
        description: 'Aşırı yüksek piyasa faizleri sebebiyle reel sektör finansmana erişemiyor. Şirket iflasları kapıda.',
        type: 'danger',
        condition: (s) => (s.interestRate || 0) > 75
    },
    {
        id: 'employment_miracle',
        title: 'İstihdam Mucizesi',
        description: 'İşsizlik rekor seviyede düşük. Toplumun geleceğe dair umutları artıyor, ancak ücret kaynaklı enflasyonist baskı var.',
        type: 'success',
        condition: (s) => s.unemployment < 6
    },
    {
        id: 'cultural_renaissance',
        title: 'Kültürel Rönesans',
        description: 'Kültür ve sanat yatırımları zirvede. Toplumsal kutuplaşma yumuşarken milli gurur ve hoşgörü yükseliyor.',
        type: 'success',
        condition: (s) => s.implementedPolicyIds.filter(id => id.startsWith('ks-') || id.startsWith('kultur-')).length >= 4
    },
    {
        id: 'generous_welfare',
        title: 'Cömert Refah Devleti',
        description: 'Sağlık, eğitim ve aile destekleri çok güçlü. Hazine üzerinde ciddi yük olsa da halk hükümetin arkasında.',
        type: 'info',
        condition: (s) => s.implementedPolicyIds.includes('sa-1') && s.implementedPolicyIds.includes('sg-2') && s.implementedPolicyIds.includes('ai-1')
    },
    {
        id: 'education_boom',
        title: 'Eğitim Seferberliği',
        description: 'Eğitim sistemindeki vizyoner atılımlar meyvesini veriyor. Gençlerin kaygısı azalıyor, uzun vadeli katma değer büyümesi aktif.',
        type: 'success',
        condition: (s) => s.implementedPolicyIds.filter(id => id.startsWith('eg-') || id.startsWith('yeg-')).length >= 4
    },
    {
        id: 'youth_depression',
        title: 'Gençlik Depresyonu / Demografik Kriz',
        description: 'Genç nesildeki yoğun kaygı ve güvensizlik, evlilikleri öteliyor ve beyin göçünü tetikliyor.',
        type: 'danger',
        condition: (s) => (s.psychology?.youthAnxiety || 0) > 80 && s.unemployment > 12
    },
    {
        id: 'social_collapse',
        title: 'Sosyal Çöküş Riski',
        description: 'Kötü ekonomi ve yüksek gerilim, toplumsal barışı tehdit ediyor. İnsanların adalete ve geleceğe inancı bitmek üzere.',
        type: 'danger',
        condition: (s) => (s.psychology?.stressLevel || 0) > 85 && s.inflation > 70
    },
    {
        id: 'golden_age',
        title: 'Altın Çağ / Ekonomik Refah',
        description: 'Düşük enflasyon, düşük işsizlik ve güçlü büyüme! Tüketici güveni tavan yaptı, toplumsal mutluluk zirvede.',
        type: 'success',
        condition: (s) => s.inflation < 20 && s.unemployment <= 8 && s.gdpGrowth > 5
    },
    {
        id: 'political_turbulence',
        title: 'Siyasi Türbülans ve İstikrar Şoku',
        description: 'Siyasi krizler yatırımcı iklimini zehirliyor. Ülke risk primi devasa boyutlarda, sıcak para kaçışı yaşanıyor.',
        type: 'danger',
        condition: (s) => s.stability < 35
    },
    {
        id: 'rural_awakening',
        title: 'Tarımsal Uyanış',
        description: 'Tarıma yönelik güçlü destekler kır nüfusunu artırdı. Kırsal kalkınma hızlanıyor, gıda enflasyonu düşüşte.',
        type: 'success',
        condition: (s) => (s.sociology?.ruralPopulation || 0) > 12 && (s.subBudgetMultipliers?.['tarim_hayvancilik']?.['ciftci_destek'] || 0) > 120
    },
    {
        id: 'urban_collapse',
        title: 'Metropol Buhranı',
        description: 'Kırsal tamamen boşaldı, kentler aşırı göç ve betonlaşma altında eziliyor. Şehirlerde konut krizi ve stres zirvede.',
        type: 'danger',
        condition: (s) => (s.sociology?.ruralPopulation || 0) < 4 && (s.psychology?.stressLevel || 0) > 80
    },
    {
        id: 'brain_drain',
        title: 'Beyin Göçü Dalgası',
        description: 'Umutsuzluk ve liyakat sorunları yüksek eğitimli gençlerin yurt dışına kaçışını tetikliyor. Nitelikli iş gücü kaybı had safhada.',
        type: 'danger',
        condition: (s) => (s.sociology?.educationLevels?.university || 0) > 20 && (s.psychology?.futureHope || 0) < 30 && s.unemployment > 12
    }
];

export function getActiveScenariosInfo(state: GameState) {
    return SCENARIOS.filter(s => s.condition(state));
}
