import React, { useState, useMemo, useEffect } from "react";
import { GameState, Treaty } from "../types";
import { CountryData } from "../data/countries";
import {
  ShieldCheck,
  TrendingUp,
  Handshake,
  DollarSign,
  X,
  Check,
  Search,
  Globe,
  AlertTriangle,
  Plus,
  Wand2,
} from "lucide-react";

export type ModuleType =
  // Player Gives
  | "customs_discount_given"
  | "investment_freedom"
  | "lend_money"
  | "military_base_given"
  | "political_support_given"
  | "military_equipment_sell"
  | "grant_given"
  | "visa_free_given"
  // Player Takes
  | "ask_customs_discount"
  | "borrow_money"
  | "swap"
  | "military_support_asked"
  | "political_support_asked"
  | "military_equipment_buy"
  | "common_market"
  | "grant_asked"
  | "ask_visa_free";

export interface NegotiationModule {
  id: string;
  type: ModuleType;
  params: any;
}

const militaryEquipmentDB: Record<string, { id: string; name: string; cost: number; valueScore: number }[]> = {
  tr: [
    { id: "tb2", name: "Bayraktar TB2 SİHA", cost: 0.1, valueScore: 5 },
    { id: "akinci", name: "Akıncı TİHA", cost: 0.25, valueScore: 10 },
    { id: "altay", name: "Altay Tankı", cost: 0.15, valueScore: 8 },
    { id: "milgem", name: "MİLGEM Korvet", cost: 0.5, valueScore: 20 },
    { id: "kaan", name: "KAAN Savaş Uçağı", cost: 1.2, valueScore: 35 },
  ],
  usa: [
    { id: "f35", name: "F-35 Lightning II", cost: 1.5, valueScore: 40 },
    { id: "patriot", name: "MIM-104 Patriot Hava Savunma", cost: 2.0, valueScore: 50 },
    { id: "abrams", name: "M1A2 Abrams Tankı", cost: 0.2, valueScore: 10 },
  ],
  russia: [
    { id: "s400", name: "S-400 Triumf Hava Savunma", cost: 1.8, valueScore: 45 },
    { id: "su57", name: "Su-57 Felon", cost: 1.2, valueScore: 35 },
    { id: "t14", name: "T-14 Armata Tankı", cost: 0.3, valueScore: 12 },
  ],
  china: [
    { id: "j20", name: "J-20 Savaş Uçağı", cost: 1.0, valueScore: 30 },
    { id: "vt4", name: "VT-4 Tankı", cost: 0.15, valueScore: 8 },
  ],
  germany: [
    { id: "leopard2", name: "Leopard 2A7 Tankı", cost: 0.25, valueScore: 12 },
    { id: "iris", name: "IRIS-T Hava Savunma", cost: 1.0, valueScore: 30 },
  ],
  uk: [
    { id: "eurofighter_uk", name: "Eurofighter Typhoon", cost: 1.1, valueScore: 32 },
  ],
  france: [
    { id: "rafale", name: "Dassault Rafale", cost: 1.3, valueScore: 35 },
    { id: "samp", name: "SAMP/T Hava Savunma", cost: 1.5, valueScore: 38 },
  ],
  italy: [
    { id: "eurofighter_it", name: "Eurofighter Typhoon", cost: 1.1, valueScore: 32 },
    { id: "samp_it", name: "SAMP/T Hava Savunma", cost: 1.5, valueScore: 38 },
  ],
  south_korea: [
    { id: "k2", name: "K2 Black Panther Tankı", cost: 0.2, valueScore: 11 },
    { id: "k9", name: "K9 Thunder Obüsü", cost: 0.1, valueScore: 6 },
  ]
};

interface Props {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
  selectedCountry: CountryData;
  onSuccess: (treatyName: string, message: string) => void;
  onCancel: () => void;
}

export function NegotiationTable({
  state,
  setState,
  selectedCountry,
  onSuccess,
  onCancel,
}: Props) {
  const [activeModules, setActiveModules] = useState<NegotiationModule[]>([]);
  const [treatyName, setTreatyName] = useState("");
  const [durationValue, setDurationValue] = useState(48);
  const [durationType, setDurationType] = useState<
    "month" | "year" | "infinite"
  >("month");

  const generateTreatyName = () => {
    const turkishCities = [
      "Ankara",
      "İstanbul",
      "İzmir",
      "Antalya",
      "Bursa",
      "Erzurum",
      "Trabzon",
      "Adana",
    ];
    const countryCities: Record<string, string[]> = {
      greece: ["Atina", "Selanik", "Kavala", "Dedeağaç", "Gümülcine", "Rodos"],
      bulgaria: ["Sofya", "Filibe", "Varna", "Burgaz", "Rusçuk", "Plevne"],
      georgia: ["Tiflis", "Batum", "Kutaisi", "Gori"],
      armenia: ["Erivan", "Gümrü", "Vanadzor"],
      azerbaijan: ["Bakü", "Gence", "Sumgayıt", "Şuşa", "Nahçıvan", "Karabağ"],
      iran: ["Tahran", "Tebriz", "İsfahan", "Şiraz", "Meşhed", "Kum"],
      iraq: ["Bağdat", "Erbil", "Basra", "Musul", "Kerkük", "Necef"],
      syria: ["Şam", "Halep", "Humus", "Lazkiye", "İdlib", "Rakka"],
      palestine: ["Kudüs", "Ramallah", "Gazze", "El Halil", "Eriha"],
      israel: ["Tel Aviv", "Kudüs", "Hayfa", "Netanya", "Aşdod"],
      usa: [
        "Washington",
        "New York",
        "Chicago",
        "Los Angeles",
        "Houston",
        "Miami",
      ],
      china: [
        "Pekin",
        "Şanghay",
        "Guangzhou",
        "Shenzhen",
        "Hong Kong",
        "Wuhan",
      ],
      russia: [
        "Moskova",
        "St. Petersburg",
        "Kazan",
        "Novosibirsk",
        "Soçi",
        "Yalta",
      ],
      germany: ["Berlin", "Münih", "Frankfurt", "Hamburg", "Stuttgart", "Köln"],
      uk: [
        "Londra",
        "Manchester",
        "Edinburgh",
        "Birmingham",
        "Liverpool",
        "Oxford",
      ],
      france: ["Paris", "Marsilya", "Lyon", "Toulouse", "Nice", "Bordo"],
      italy: ["Roma", "Milano", "Napoli", "Torino", "Venedik", "Floransa"],
      japan: ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Sapporo", "Hiroşima"],
      south_korea: ["Seul", "Busan", "İncheon", "Daegu", "Daejeon"],
      india: ["Yeni Delhi", "Mumbai", "Bangalore", "Kalküta", "Chennai"],
      brazil: [
        "Brasília",
        "Rio de Janeiro",
        "São Paulo",
        "Salvador",
        "Fortaleza",
      ],
      mexico: ["Meksiko", "Guadalajara", "Monterrey", "Cancún"],
      indonesia: ["Cakarta", "Surabaya", "Bali", "Bandung"],
      saudi_arabia: ["Riyad", "Cidde", "Mekke", "Medine", "Dammam", "Taif"],
      uae: ["Abu Dabi", "Dubai", "Şarika", "Acman"],
      qatar: ["Doha", "El Vakra", "El Haur"],
      egypt: ["Kahire", "İskenderiye", "Şarm El-Şeyh", "Luksor", "Süveyş"],
      south_africa: ["Pretoria", "Cape Town", "Johannesburg", "Durban"],
      netherlands: ["Amsterdam", "Rotterdam", "Lahey", "Utrecht"],
      belgium: ["Brüksel", "Anvers", "Gent", "Brugge"],
      pakistan: ["İslamabad", "Lahor", "Karaçi", "Peşaver", "Ketta"],
      eu: [
        "Brüksel",
        "Strazburg",
        "Frankfurt",
        "Lüksemburg",
        "Cenevre",
        "Maastricht",
      ],
      un: ["New York", "Cenevre", "Viyana", "Lahey", "Nairobi", "Paris"],
      imf: ["Washington", "Cenevre", "Paris", "Londra", "Bretton Woods"],
    };

    const targetCities = countryCities[selectedCountry.id] || [
      "Cenevre",
      "Lozan",
      "Montrö",
      "Viyana",
      "Paris",
    ];
    const countryName = selectedCountry.name;
    const trCity =
      turkishCities[Math.floor(Math.random() * turkishCities.length)];
    const targetCity =
      targetCities[Math.floor(Math.random() * targetCities.length)];

    // We generate exactly 10 alternatives using these variables to give random but contextual names
    const alternatives = [
      `${targetCity} Anlaşması`,
      `${trCity} Anlaşması`,
      `${countryName} Mutabakatı`,
      `${trCity}-${targetCity} Paktı`,
      `${targetCity} Protokolü`,
      `${trCity} Sözleşmesi`,
      `Yeni ${targetCity} Paktı`,
      `${targetCity} Deklarasyonu`,
      `Büyük ${countryName} Anlaşması`,
      `${trCity} Zirvesi Kararları`,
    ];

    setTreatyName(
      alternatives[Math.floor(Math.random() * alternatives.length)],
    );
  };

  useEffect(() => {
    generateTreatyName();
  }, [selectedCountry.id]); // Re-run when country changes

  const addModule = (type: ModuleType) => {
    if (activeModules.find((m) => m.type === type)) return; // Prevent duplicates for simplicity, except maybe loans but let's keep it simple

    const newModule: NegotiationModule = {
      id: Math.random().toString(),
      type,
      params: {},
    };

    if (type === "customs_discount_given" || type === "ask_customs_discount") {
      newModule.params.discount = 10;
    } else if (type === "lend_money" || type === "borrow_money") {
      newModule.params.amount = 5;
      newModule.params.interest = 5;
    } else if (type === "swap") {
      newModule.params.usdAmount = 5;
      newModule.params.tryAmount = 150;
    } else if (type === "military_equipment_sell") {
      const trEq = militaryEquipmentDB.tr;
      if (trEq && trEq.length > 0) {
        newModule.params.equipmentId = trEq[0].id;
        newModule.params.quantity = 1;
      }
    } else if (type === "military_equipment_buy") {
      const otherEq = militaryEquipmentDB[selectedCountry.id] || militaryEquipmentDB.usa;
      if (otherEq && otherEq.length > 0) {
        newModule.params.equipmentId = otherEq[0].id;
        newModule.params.quantity = 1;
      }
    } else if (type === "grant_given" || type === "grant_asked") {
      newModule.params.amount = 1;
    }

    setActiveModules([...activeModules, newModule]);
  };

  const removeModule = (id: string) => {
    setActiveModules(activeModules.filter((m) => m.id !== id));
  };

  const updateModuleParams = (id: string, key: string, value: number | string) => {
    setActiveModules(
      activeModules.map((m) => {
        if (m.id === id) {
          return { ...m, params: { ...m.params, [key]: value } };
        }
        return m;
      }),
    );
  };

  const calculateScore = (module: NegotiationModule): number => {
    let score = 0;
    // Rough estimation based on GDP
    let isRich = false;
    let isPoor = false;
    if (selectedCountry.gdp.includes("Trilyon")) {
      isRich = true;
    } else if (selectedCountry.gdp.includes("Milyar")) {
      const gdpVal = parseFloat(selectedCountry.gdp.replace(/[^0-9.]/g, ""));
      if (gdpVal < 100) isPoor = true;
    }

    switch (module.type) {
      case "customs_discount_given":
        score = (module.params.discount || 0) * 1.5;
        break;
      case "investment_freedom":
        score = 20;
        break;
      case "visa_free_given":
        score = 25;
        break;
      case "lend_money":
        score =
          (module.params.amount || 0) * (isPoor ? 3 : 1) -
          (module.params.interest || 0) * 2;
        break;
      case "military_base_given":
        score = 30;
        break;
      case "political_support_given":
        score = 15;
        break;

      case "ask_visa_free":
        score = -30;
        break;
      case "ask_customs_discount":
        score = -(module.params.discount || 0) * 2;
        break;
      case "borrow_money":
        score =
          -(module.params.amount || 0) * (isRich ? 1 : 3) +
          (module.params.interest || 0) * 1.5;
        break;
      case "swap":
        const marketRate = state.exchangeRate || 30.0;
        const usdValue = module.params.usdAmount || 0;
        const tryValue = module.params.tryAmount || 0;
        const tryInUsd = tryValue / marketRate;
        // AI gives USD (bad for them), gets TRY (good for them)
        // If tryInUsd > usdValue, it's slightly positive for them.
        score = (tryInUsd - usdValue) * 5;
        if (score > 0) score = score * 0.5; // Diminished returns on overpaying
        break;
      case "military_support_asked":
        score = -35;
        break;
      case "political_support_asked":
        score = -15;
        break;
      case "common_market":
        score = -75;
        break;
      case "military_equipment_sell": {
        const trEq = militaryEquipmentDB.tr?.find(e => e.id === module.params.equipmentId);
        if (trEq) {
          score = (trEq.valueScore * (module.params.quantity || 1));
        } else {
          score = 10;
        }
        break;
      }
      case "military_equipment_buy": {
        let otherEq = militaryEquipmentDB[selectedCountry.id]?.find(e => e.id === module.params.equipmentId);
        if (!otherEq) {
          // fallback to usa or some default if list was empty but selected? shouldn't happen but safe
          otherEq = militaryEquipmentDB.usa?.find(e => e.id === module.params.equipmentId);
        }
        if (otherEq) {
          score = -(otherEq.valueScore * (module.params.quantity || 1));
        } else {
          score = -10;
        }
        break;
      }
      case "grant_given":
        score = (module.params.amount || 0) * 15; // Grants are highly valued
        break;
      case "grant_asked":
        score = -(module.params.amount || 0) * 20; // Asking for grants costs a lot of score
        break;
    }

    return Math.round(score);
  };

  const totalScore = activeModules.reduce(
    (acc, m) => acc + calculateScore(m),
    0,
  );

  const getDynamicRelation = (countryId: string, base: number) => {
    let bonus = state.countryRelations?.[countryId] || 0;
    (state.treaties || []).forEach((t) => {
      if (t.isActive && t.countryId === countryId && t.effects.relationBonus) {
        bonus += t.effects.relationBonus;
      }
    });
    return Math.min(100, Math.max(0, base + bonus));
  };

  const dynamicRelation = getDynamicRelation(selectedCountry.id, selectedCountry.relationWithTurkey || 50);

  // Base score based on relations
  // If relation is < 50, it adds a negative penalty. If > 50, adds a positive bonus.
  const relationBonus = Math.round((dynamicRelation - 50) / 2);
  const finalScore = totalScore + relationBonus;

  const canSign =
    finalScore >= 0 && activeModules.length > 0 && treatyName.trim().length > 0;

  const handleSign = (forceLeverage: boolean = false) => {
    if (!canSign && !forceLeverage) return;

    let totalGdpEffect = 0;
    let totalInflationEffect = 0;
    let totalRelationBonus = 0;
    let totalStabilityEffect = 0;
    let totalPublicSupportEffect = 0;
    let totalSocialTensionEffect = 0;

    let loanAmountUsd = 0;
    let loanInterestRate = 0;
    let swapUsd = 0;
    let swapTry = 0;
    let equipmentTradeUsd = 0;
    let totalGrantGiven = 0;
    let totalGrantReceived = 0;

    let descriptionParts: string[] = [];

    activeModules.forEach((m) => {
      switch (m.type) {
        case "customs_discount_given":
          totalGdpEffect -= 0.005 * m.params.discount;
          totalRelationBonus += 5;
          descriptionParts.push(
            `%${m.params.discount} Gümrük İndirimi Sağlandı`,
          );
          break;
        case "investment_freedom":
          totalGdpEffect += 0.01;
          totalRelationBonus += 5;
          descriptionParts.push("Yatırım Serbestisi Tanındı");
          break;
        case "visa_free_given":
          totalGdpEffect += 0.005;
          totalSocialTensionEffect += 0.01;
          totalPublicSupportEffect -= 0.01;
          totalRelationBonus += 12;
          descriptionParts.push("Vize Serbestisi Verildi");
          break;
        case "lend_money":
          loanAmountUsd -= m.params.amount;
          loanInterestRate = m.params.interest; // Last one overwrites
          totalRelationBonus += 15;
          descriptionParts.push(
            `$${m.params.amount} Mr Borç Verildi (%${m.params.interest} Faiz)`,
          );
          break;
        case "military_base_given":
          totalStabilityEffect += 0.05;
          totalRelationBonus += 10;
          descriptionParts.push("Askeri Üs/Erişim Verildi");
          break;
        case "political_support_given":
          totalRelationBonus += 8;
          descriptionParts.push("Siyasi Destek Sağlandı");
          break;

        case "ask_visa_free":
          totalGdpEffect += 0.005;
          totalPublicSupportEffect += 0.05;
          totalRelationBonus -= 15;
          descriptionParts.push("Vize Serbestisi Alındı");
          break;
        case "ask_customs_discount":
          totalGdpEffect += 0.01 * m.params.discount;
          totalInflationEffect -= 0.01;
          descriptionParts.push(`%${m.params.discount} Gümrük İndirimi Alındı`);
          break;
        case "borrow_money":
          loanAmountUsd += m.params.amount;
          loanInterestRate = m.params.interest;
          totalRelationBonus -= 5;
          descriptionParts.push(
            `$${m.params.amount} Mr Borç Alındı (%${m.params.interest} Faiz)`,
          );
          break;
        case "swap":
          swapUsd += m.params.usdAmount;
          swapTry += m.params.tryAmount;
          totalRelationBonus += 5;
          totalGdpEffect += 0.02;
          totalInflationEffect -= 0.02;
          descriptionParts.push(
            `Swap Hattı ($${m.params.usdAmount} Mr <-> ${m.params.tryAmount} Mr TL)`,
          );
          break;
        case "military_support_asked":
          totalStabilityEffect += 0.2;
          descriptionParts.push("Askeri Destek Alındı");
          break;
        case "political_support_asked":
          totalRelationBonus -= 2;
          descriptionParts.push("Siyasi Destek Alındı");
          break;
        case "common_market":
          totalGdpEffect += 0.05;
          totalInflationEffect -= 0.05;
          totalRelationBonus += 30;
          descriptionParts.push("Ortak Pazar Kuruldu (AB Benzeri)");
          break;
        case "military_equipment_sell": {
          const trEq = militaryEquipmentDB.tr?.find(e => e.id === m.params.equipmentId);
          if (trEq) {
            const qty = m.params.quantity || 1;
            const rev = trEq.cost * qty;
            totalGdpEffect += rev * 0.01; // small boost
            equipmentTradeUsd += rev; // revenue
            totalRelationBonus += 5;
            totalPublicSupportEffect += 0.05;
            descriptionParts.push(`${qty}x ${trEq.name} Satıldı ($${rev.toFixed(2)} Mr)`);
          }
          break;
        }
        case "military_equipment_buy": {
          let otherEq = militaryEquipmentDB[selectedCountry.id]?.find(e => e.id === m.params.equipmentId);
          if (!otherEq) otherEq = militaryEquipmentDB.usa?.find(e => e.id === m.params.equipmentId);
          if (otherEq) {
            const qty = m.params.quantity || 1;
            const cost = otherEq.cost * qty;
            equipmentTradeUsd -= cost; // expense
            totalStabilityEffect += 0.1 * qty; // boost stability/military power
            totalRelationBonus += 5;
            descriptionParts.push(`${qty}x ${otherEq.name} Alındı ($${cost.toFixed(2)} Mr)`);
          }
          break;
        }
        case "grant_given":
          totalGrantGiven += m.params.amount;
          totalRelationBonus += 20 * m.params.amount;
          descriptionParts.push(`$${m.params.amount} Mr Hibe Verildi`);
          break;
        case "grant_asked":
          totalGrantReceived += m.params.amount;
          totalRelationBonus -= 10 * m.params.amount;
          descriptionParts.push(`$${m.params.amount} Mr Hibe Alındı`);
          break;
      }
    });

    const finalDurationMonths =
      durationType === "infinite"
        ? 99999
        : durationType === "year"
          ? durationValue * 12
          : durationValue;

    const newTreaty: Treaty = {
      id: `tr_${selectedCountry.id}_${Date.now()}`,
      countryId: selectedCountry.id,
      name: treatyName || `${selectedCountry.name} Mutabakatı`, // Fallback
      type: "political", // Generic type for composite treaties
      subType: "Müzakere Masası",
      description: `[Dinamik Sözleşme]\n${descriptionParts.join(" | ")}`,
      durationMonths: finalDurationMonths,
      remainingMonths: finalDurationMonths,
      isActive: true,
      loanAmountUsd: loanAmountUsd !== 0 ? loanAmountUsd : undefined,
      loanInterestRate: loanAmountUsd !== 0 ? loanInterestRate : undefined,
      swapAmountUsd: swapUsd !== 0 ? swapUsd : undefined,
      swapAmountTry: swapTry !== 0 ? swapTry : undefined,
      usedPoliticalLeverage: forceLeverage,
      effects: {
        gdpGrowth: Number(totalGdpEffect.toFixed(3)),
        inflation: Number(totalInflationEffect.toFixed(3)),
        stability: Number(totalStabilityEffect.toFixed(3)),
        relationBonus: totalRelationBonus,
        publicSupport: Number(totalPublicSupportEffect.toFixed(3)),
        socialTension: Number(totalSocialTensionEffect.toFixed(3)),
      },
    };

    setState((prev) => {
      let newReserves = prev.reserves || 0;
      let newExternalDebt = prev.externalDebt || 0;
      let newBudget = prev.budget || 0;

      if (loanAmountUsd > 0) {
        newReserves += loanAmountUsd;
        newExternalDebt += loanAmountUsd;
        newBudget +=
          loanAmountUsd * (prev.exchangeRate || 30.0) * 1_000_000_000;
      } else if (loanAmountUsd < 0) {
        newReserves += loanAmountUsd; // Loan amount is negative for lending
        newBudget +=
          loanAmountUsd * (prev.exchangeRate || 30.0) * 1_000_000_000;
      }

      if (swapUsd > 0) {
        newReserves += swapUsd;
        newBudget -= swapTry * 1_000_000_000;
      }

      if (equipmentTradeUsd !== 0) {
        newReserves += equipmentTradeUsd;
        newBudget += equipmentTradeUsd * (prev.exchangeRate || 30.0) * 1_000_000_000;
      }

      if (totalGrantGiven > 0) {
        newReserves -= totalGrantGiven;
        newBudget -= totalGrantGiven * (prev.exchangeRate || 30.0) * 1_000_000_000;
      }
      if (totalGrantReceived > 0) {
        newReserves += totalGrantReceived;
        newBudget += totalGrantReceived * (prev.exchangeRate || 30.0) * 1_000_000_000;
      }

      return {
        ...prev,
        budget: newBudget,
        reserves: newReserves,
        externalDebt: newExternalDebt,
        treaties: [...(prev.treaties || []), newTreaty as any],
        notifications: [
          ...(prev.notifications || []),
          {
            id: `news-${Date.now()}`,
            title: forceLeverage
              ? `Zoraki Anlaşma: ${selectedCountry.name}`
              : `Yeni Anlaşma: ${selectedCountry.name}`,
            message: `${selectedCountry.name} ile önerilen "${treatyName}" başarıyla imzalandı.${forceLeverage ? " (Politik İpotek Verildi)" : ""}`,
            type: forceLeverage ? "warning" : "success",
            date: new Date(prev.currentDate),
            sentiment: forceLeverage ? "neutral" : "positive",
            impact: "high",
            source: "Dışişleri Bakanlığı",
          },
        ],
      };
    });

    onSuccess(
      treatyName,
      forceLeverage
        ? "Politik koz kullanarak anlaşmayı zorla imzalattık. Bu durum ileride ciddi tavizler vermemizi gerektirebilir."
        : "Müzakereler başarıyla sonuçlandı ve anlaşma imzalandı.",
    );
  };

  const renderModuleForm = (m: NegotiationModule) => {
    if (
      m.type === "customs_discount_given" ||
      m.type === "ask_customs_discount"
    ) {
      return (
        <div className="mt-2">
          <label className="text-[10px] text-slate-400 block mb-0.5">
            İndirim Oranı (%)
          </label>
          <input
            type="number"
            value={m.params.discount}
            onChange={(e) =>
              updateModuleParams(m.id, "discount", Number(e.target.value))
            }
            className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>
      );
    }
    if (m.type === "lend_money" || m.type === "borrow_money") {
      return (
        <div className="mt-2 flex gap-2">
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-0.5">
              Miktar (Mr $)
            </label>
            <input
              type="number"
              value={m.params.amount}
              onChange={(e) =>
                updateModuleParams(m.id, "amount", Number(e.target.value))
              }
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-0.5">
              Faiz (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={m.params.interest}
              onChange={(e) =>
                updateModuleParams(m.id, "interest", Number(e.target.value))
              }
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      );
    }
    if (m.type === "swap") {
      return (
        <div className="mt-2 flex gap-2">
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-0.5">
              İstenen (Mr $)
            </label>
            <input
              type="number"
              value={m.params.usdAmount}
              onChange={(e) =>
                updateModuleParams(m.id, "usdAmount", Number(e.target.value))
              }
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-0.5">
              Verilen (Mr TL)
            </label>
            <input
              type="number"
              value={m.params.tryAmount}
              onChange={(e) =>
                updateModuleParams(m.id, "tryAmount", Number(e.target.value))
              }
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      );
    }
    if (m.type === "military_equipment_sell" || m.type === "military_equipment_buy") {
      const isSell = m.type === "military_equipment_sell";
      let options = militaryEquipmentDB[isSell ? "tr" : selectedCountry.id] || [];
      if (!isSell && options.length === 0) {
        options = militaryEquipmentDB.usa; // Fallback so we have something to show
      }
      return (
        <div className="mt-2 flex gap-2">
          <div className="flex-1">
            <label className="text-[10px] text-slate-400 block mb-0.5">Birim</label>
            <select
              value={m.params.equipmentId || ""}
              onChange={(e) => updateModuleParams(m.id, "equipmentId", e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            >
              {options.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
          </div>
          <div className="w-16">
            <label className="text-[10px] text-slate-400 block mb-0.5">Adet</label>
            <input
              type="number"
              min="1"
              value={m.params.quantity || 1}
              onChange={(e) => updateModuleParams(m.id, "quantity", Number(e.target.value))}
              className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      );
    }
    if (m.type === "grant_given" || m.type === "grant_asked") {
      return (
        <div className="mt-2">
          <label className="text-[10px] text-slate-400 block mb-0.5">Miktar (Milyar $)</label>
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={m.params.amount || 1}
            onChange={(e) => updateModuleParams(m.id, "amount", Number(e.target.value))}
            className="w-full bg-slate-900/50 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-none transition-colors"
          />
        </div>
      );
    }
    return null;
  };

  const moduleNames: Record<ModuleType, string> = {
    customs_discount_given: "Gümrük İndirimi Sağla",
    investment_freedom: "Yatırım Serbestisi Tanı",
    lend_money: "Dış Borç Ver",
    military_base_given: "Askeri Üs/Erişim Ver",
    political_support_given: "Siyasi Destek Ver",
    military_equipment_sell: "Askeri Satış Yap",
    grant_given: "Hibe Ver",
    visa_free_given: "Vize Serbestisi Ver",
    ask_customs_discount: "Gümrük İndirimi İste",
    borrow_money: "Dış Borç İste",
    swap: "Swap Hattı Aç",
    military_support_asked: "Askeri Destek İste",
    political_support_asked: "Siyasi Destek İste",
    military_equipment_buy: "Askeri Alım Yap",
    common_market: "Ortak Pazar Kur",
    grant_asked: "Hibe İste",
    ask_visa_free: "Vize Serbestisi İste",
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 rounded-xl overflow-hidden border border-slate-700 min-h-0">
      <div className="p-4 md:p-5 border-b border-slate-700 bg-slate-800/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Handshake size={24} className="text-indigo-400" /> Dinamik Müzakere
            Masası
          </h3>
          <p className="text-sm text-slate-400 mt-1">
            Ver-Al prensibiyle modüler diplomatik sözleşme hazırlayın.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <input
              type="text"
              placeholder="Anlaşma Başlığı"
              value={treatyName}
              onChange={(e) => setTreatyName(e.target.value)}
              className="bg-slate-900 border border-slate-600 rounded-lg pl-4 pr-10 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 w-full min-w-[250px]"
            />
            <button
              onClick={generateTreatyName}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-indigo-400 transition-colors"
              title="Rastgele İsim Üret"
            >
              <Wand2 size={16} />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-600 rounded-lg px-2 py-1.5 h-[38px]">
            {durationType !== "infinite" && (
              <input
                type="number"
                value={durationValue}
                onChange={(e) => setDurationValue(Number(e.target.value))}
                className="bg-transparent w-12 text-sm text-white focus:outline-none text-center border-r border-slate-700 pr-2"
                min={1}
              />
            )}
            <select
              value={durationType}
              onChange={(e) =>
                setDurationType(e.target.value as "month" | "year" | "infinite")
              }
              className="bg-transparent text-sm text-slate-300 focus:outline-none cursor-pointer outline-none"
            >
              <option value="month" className="bg-slate-800">
                Ay
              </option>
              <option value="year" className="bg-slate-800">
                Yıl
              </option>
              <option value="infinite" className="bg-slate-800">
                Süresiz
              </option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-700/50 min-h-0 overflow-y-auto lg:overflow-hidden">
        {/* Left Column - Player Gives */}
        <div className="p-4 bg-slate-800/30 overflow-y-auto min-h-0">
          <h4 className="text-emerald-400 font-semibold mb-3 flex items-center gap-2 text-sm border-b border-slate-700/50 pb-2">
            Türkiye'nin Verebilecekleri
          </h4>
          <div className="space-y-3">
            {(
              [
                "customs_discount_given",
                "investment_freedom",
                "lend_money",
                "military_base_given",
                "political_support_given",
                "military_equipment_sell",
                "grant_given",
                "visa_free_given",
              ] as ModuleType[]
            ).map((type) => (
              <button
                key={type}
                onClick={() => addModule(type)}
                disabled={activeModules.some((m) => m.type === type)}
                className="w-full text-left p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group flex justify-between items-center shadow-sm"
              >
                <span className="text-sm font-medium text-slate-200">
                  {moduleNames[type]}
                </span>
                <Plus
                  size={16}
                  className="text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Middle Column - Negotiation Table */}
        <div className="p-4 bg-slate-900 flex flex-col relative overflow-hidden shadow-inner min-h-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-slate-900/0 to-slate-900/0 pointer-events-none" />

          <h4 className="text-indigo-400 font-semibold mb-3 flex items-center gap-2 text-sm border-b border-slate-700/50 pb-2 z-10 shrink-0">
            Aktif Sözleşme Maddeleri
          </h4>

          <div className="flex-1 overflow-y-auto space-y-1.5 z-10 pr-2 pb-2 min-h-0">
            {activeModules.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-500 text-sm italic text-center p-4 border-2 border-dashed border-slate-700 rounded-xl">
                Sol veya sağ panelden maddeleri ekleyerek müzakereye başlayın.
              </div>
            ) : (
              activeModules.map((m) => {
                const score = calculateScore(m);
                const isPositive = score >= 0;
                return (
                  <div
                    key={m.id}
                    className={`shrink-0 p-2 rounded-lg border shadow-sm ${isPositive ? "border-emerald-500/30 bg-emerald-500/5" : "border-rose-500/30 bg-rose-500/5"}`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h5
                          className={`font-medium text-xs ${isPositive ? "text-emerald-300" : "text-rose-300"}`}
                        >
                          {moduleNames[m.type]}
                        </h5>
                        {renderModuleForm(m)}
                      </div>
                      <div className="flex flex-col items-end gap-1 ml-2">
                        <button
                          onClick={() => removeModule(m.id)}
                          className="text-slate-400 hover:text-white p-0.5"
                        >
                          <X size={12} />
                        </button>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${isPositive ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}
                        >
                          {score > 0 ? `+${score}` : score}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Scoring & Actions */}
          <div className="mt-auto border-t border-slate-700 pt-2 z-10 space-y-2 shrink-0">
            <div className="bg-slate-900/50 rounded-lg px-2 py-1.5 border border-slate-700/50">
              <div className="flex justify-between items-center mb-1">
                <span className="text-slate-400 text-xs">İlişki Bonusu</span>
                <span
                  className={`font-mono text-xs font-medium ${relationBonus >= 0 ? "text-emerald-400" : "text-rose-400"}`}
                >
                  {relationBonus > 0 ? `+${relationBonus}` : relationBonus}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-slate-700/50">
                <span className="text-white text-xs font-medium">
                  Net Kabul Puanı
                </span>
                <span
                  className={`text-sm font-black ${finalScore >= 0 ? "text-emerald-400" : "text-rose-400"}`}
                >
                  {finalScore > 0 ? `+${finalScore}` : finalScore}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => handleSign(false)}
                disabled={!canSign}
                className={`w-full py-1.5 rounded-md font-bold flex items-center justify-center gap-1.5 transition-all text-xs ${
                  canSign
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm shadow-indigo-500/20"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed"
                }`}
              >
                <Check size={14} /> İmzala{" "}
                {canSign ? "(Kabul Edildi)" : "(Bekleniyor)"}
              </button>

              {!canSign && activeModules.length > 0 && (
                <button
                  onClick={() => handleSign(true)}
                  className="w-full py-1.5 rounded-md font-bold bg-amber-600/20 hover:bg-amber-600/30 border border-amber-500/50 text-amber-400 flex items-center justify-center gap-1.5 transition-colors text-xs"
                >
                  <AlertTriangle size={14} /> Politik Koz Kullan (Riskli)
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - AI Gives / Player Takes */}
        <div className="p-4 bg-slate-800/30 overflow-y-auto min-h-0">
          <h4 className="text-rose-400 font-semibold mb-3 flex items-center gap-2 text-sm border-b border-slate-700/50 pb-2">
            Karşı Ülkenin Verebilecekleri
          </h4>
          <div className="space-y-3">
            {(
              [
                "ask_customs_discount",
                "borrow_money",
                "swap",
                "military_support_asked",
                "political_support_asked",
                "military_equipment_buy",
                "common_market",
                "grant_asked",
                "ask_visa_free"
              ] as ModuleType[]
            ).map((type) => (
              <button
                key={type}
                onClick={() => addModule(type)}
                disabled={activeModules.some((m) => m.type === type)}
                className="w-full text-left p-4 rounded-xl border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group flex justify-between items-center shadow-sm"
              >
                <span className="text-sm font-medium text-slate-200">
                  {moduleNames[type]}
                </span>
                <Plus
                  size={16}
                  className="text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
