import React, { useState } from "react";
import { GameState, Policy } from "../types";
import {
  UserCircle,
  UserMinus,
  MessageSquare,
  AlertCircle,
  RefreshCw,
  X,
  ChevronRight,
  Star,
  Activity,
  Shield,
  Eye,
  Building2,
  Settings2,
  PlayCircle,
  PauseCircle,
  Ban,
  Hammer,
  Landmark,
  Scale,
  Coins,
  BookOpen,
  HeartPulse,
  Users,
  Siren,
  Tractor,
  TreePine,
  Train,
  Zap,
  Globe,
  Dumbbell,
  Heart,
  Cpu,
  Camera,
  Briefcase,
} from "lucide-react";
import { initialMinistersData } from "../data/ministers";
import { initialPolicies } from "../data/policies";
import { FIRST_NAMES, LAST_NAMES } from "../utils/cityDataGenerator";
import {
  calculateMinistryBudgets,
  calculateTaxRevenue,
  ministrySubCategories,
} from "../utils/taxesUtils";
import { TR_CITIES, MINISTRY_STRUCTURES } from "../data/ministryProjects";
import { getCityCapacity, generateCityData } from "../utils/cityDataGenerator";
import { getEmploymentCapacity } from "../utils/employmentEngine";

interface CabinetProps {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
}

const ministerCategoriesMap: Record<string, string[]> = {
  maliye: ["Madencilik", "Konut ve Emlak", "Ekonomi", "Maliye"],
  icisleri: ["Emniyet", "Milli İstihbarat", "Göç ve Sığınmacı"],
  savunma: ["Ordu", "Savunma"],
  adalet: ["Yargı", "Adalet"],
  egitim: ["Eğitim"],
  saglik: ["Sağlık"],
  calisma_sosyal_guvenlik: ["Sosyal Güvenlik", "Çalışma"],
  cevre_sehircilik: ["Çevre", "Şehircilik"],
  tarim_hayvancilik: ["Tarım", "Hayvancılık"],
  ulastirma: ["Ulaşım", "Altyapı"],
  enerji: ["Enerji", "Tabii Kaynaklar"],
  disisleri: ["Dış Politika", "Dış İlişkiler"],
  genclik_spor: ["Spor", "Gençlik"],
  aile_sosyal: ["Aile", "Sosyal Hizmetler"],
  sanayi_teknoloji: ["Sanayi", "Teknoloji", "Uzay"],
  kultur_turizm: ["Kültür Sanat", "Turizm"],
  ticaret: ["Gümrük", "Ticaret", "İhracat"],
};

export function CabinetView({ state, setState }: CabinetProps) {
  const [selectedMinisterForChange, setSelectedMinisterForChange] = useState<
    string | null
  >(null);
  const [ministerAlternatives, setMinisterAlternatives] = useState<string[]>([]);
  const [selectedMinisterForChat, setSelectedMinisterForChat] = useState<
    string | null
  >(null);
  const [selectedMinisterProfile, setSelectedMinisterProfile] = useState<
    string | null
  >(null);
  const [selectedDialogueId, setSelectedDialogueId] = useState<string | null>(
    null,
  );
  const [chatStage, setChatStage] = useState<"options" | "response">("options");
  const [dynamicSuggestedPolicy, setDynamicSuggestedPolicy] =
    useState<Policy | null>(null);
  const [activeTab, setActiveTab] = useState<"ministers" | "projects">(
    "ministers",
  );
  const [showNewProjectModal, setShowNewProjectModal] = useState<string | null>(
    null,
  );
  const [newProjectForm, setNewProjectForm] = useState<{
    city: string;
    structureId: string;
    targetLevel: number;
    buildType: "scratch" | "upgrade";
    sourceLevel: number;
    accelerated: boolean;
  }>({
    city: "",
    structureId: "",
    targetLevel: 1,
    buildType: "scratch",
    sourceLevel: 1,
    accelerated: false,
  });
  const [projectSort, setProjectSort] = useState<{
    column: string;
    direction: "asc" | "desc";
  }>({ column: "date", direction: "asc" });
  const [projectPage, setProjectPage] = useState(1);
  const [allProjectsPage, setAllProjectsPage] = useState(1);

  const getMinisterStats = (name: string) => {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash << 5) - hash + name.charCodeAt(i);
      hash |= 0;
    }
    const seededRandom = (seed: number) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };
    return {
      loyalty: Math.floor(seededRandom(hash + 1) * 11) + 10, // 10-20
      competence: Math.floor(seededRandom(hash + 2) * 15) + 5, // 5-20
      popularity: Math.floor(seededRandom(hash + 3) * 15) + 5,
      vision: Math.floor(seededRandom(hash + 4) * 15) + 5,
    };
  };

  const taxResults = calculateTaxRevenue(state.taxRates || {}, state);
  const currentPriceIndex = state.priceIndex || 1.0;
  const totalYearlyRevenue = taxResults.totalYearlyRevenue * currentPriceIndex;

  const { subBudgetsAmounts, allocatedBudgets, monthlyBudgets, budgetShares } =
    calculateMinistryBudgets(state, totalYearlyRevenue);

  const iconMap: Record<string, any> = {
    Landmark, Scale, Coins, BookOpen, Shield, HeartPulse, Users, Siren,
    Tractor, TreePine, Train, Zap, Globe, Dumbbell, Heart, Cpu, Camera, Briefcase
  };

  const emojiMap: Record<string, string> = {
    'maliye': '💰',
    'icisleri': '🚔',
    'savunma': '🛡️',
    'adalet': '⚖️',
    'egitim': '📚',
    'saglik': '🏥',
    'calisma_sosyal_guvenlik': '🤝',
    'cevre_sehircilik': '🌲',
    'tarim_hayvancilik': '🌾',
    'ulastirma': '🚆',
    'enerji': '⚡',
    'disisleri': '🌍',
    'genclik_spor': '🏅',
    'aile_sosyal': '👨‍👩‍👧‍👦',
    'sanayi_teknoloji': '🏭',
    'kultur_turizm': '🏛️',
    'ticaret': '🚢'
  };

  const formatMoney = (amount: number) => {
    return `₺${(amount / 1000000000).toFixed(2)} Milyar`;
  };

  const handleChangeMinister = (ministerId: string, newName: string) => {
    setState((prev) => ({
      ...prev,
      ministers: {
        ...prev.ministers,
        [ministerId]: {
          name: newName,
          changedThisTurn: true,
          stats: getMinisterStats(newName),
        },
      },
    }));
    setSelectedMinisterForChange(null);
  };

  const handleOpenChat = (ministerId: string) => {
    setSelectedMinisterForChat(ministerId);
    setChatStage("options");
    setSelectedDialogueId(null);

    const cats = ministerCategoriesMap[ministerId] || [];
    const unimplemented = initialPolicies.filter(
      (p) =>
        cats.includes(p.category) &&
        !state.implementedPolicyIds.includes(p.id) &&
        !state.activePoliciesInProcess.some((ap) => ap.policyId === p.id),
    );

    if (unimplemented.length > 0) {
      const randomPolicy =
        unimplemented[Math.floor(Math.random() * unimplemented.length)];
      setDynamicSuggestedPolicy(randomPolicy);
    } else {
      setDynamicSuggestedPolicy(null);
    }
  };

  const handleBulkProjectAction = (action: "pause" | "resume" | "cancel") => {
    setState((prev) => {
      const newMinistryProjects = { ...(prev.ministryProjects || {}) };
      Object.keys(newMinistryProjects).forEach((ministryId) => {
        if (ministryId === "belediyeler") return; // Belediyelere karışamayız
        
        if (action === "cancel") {
          newMinistryProjects[ministryId] = newMinistryProjects[ministryId].filter(
            (p) => p.status === "completed"
          );
        } else {
          newMinistryProjects[ministryId] = newMinistryProjects[ministryId].map((p) => {
            if (p.status !== "completed" && p.status !== "cancelled") {
              if (action === "pause") return { ...p, status: "paused" };
              if (action === "resume") return { ...p, status: "active" };
            }
            return p;
          });
        }
      });
      return {
        ...prev,
        ministryProjects: newMinistryProjects,
      };
    });
  };

  const handleBanConstructions = () => {
    setState((prev) => ({
      ...prev,
      constructionBan: !prev.constructionBan,
    }));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-700/50 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            Kabine ve Altyapı
          </h2>
          <p className="text-slate-400 mt-1">
            Bakanlıkları, yatırımları ve devam eden altyapı projelerini yönetin.
          </p>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("ministers")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "ministers" ? "bg-blue-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Bakanlıklar
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === "projects" ? "bg-blue-500 text-white" : "text-slate-400 hover:text-white"}`}
          >
            Tüm Projeler
          </button>
        </div>
      </div>

      {activeTab === "projects" && (
        <div className="space-y-4 animate-in fade-in duration-500">
          <div className="flex flex-wrap gap-3 bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
            <button
              onClick={() => handleBulkProjectAction("resume")}
              className="px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-sm font-medium transition-colors"
            >
              Tüm İnşaatları Devam Ettir
            </button>
            <button
              onClick={() => handleBulkProjectAction("pause")}
              className="px-4 py-2 bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 rounded-lg text-sm font-medium transition-colors"
            >
              Tüm İnşaatları Durdur
            </button>
            <button
              onClick={() => handleBulkProjectAction("cancel")}
              className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg text-sm font-medium transition-colors"
            >
              Tüm İnşaatları İptal Et
            </button>
            <button
              onClick={handleBanConstructions}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ml-auto ${
                state.constructionBan
                  ? "bg-red-600 text-white"
                  : "bg-slate-700 hover:bg-slate-600 text-slate-200"
              }`}
            >
              {state.constructionBan ? "İnşaat Yasağı (Aktif)" : "Tüm İnşaatları Yasakla"}
            </button>
          </div>
          {(() => {
            const allProjects = Object.entries(
              state.ministryProjects || {},
            ).flatMap(([ministryId, projects]) =>
              projects
                .filter(
                  (p) => p.status !== "cancelled" && p.status !== "completed",
                )
                .map((p) => ({ ...p, ministryId })),
            );

            if (allProjects.length === 0) {
              return (
                <div className="p-12 bg-slate-800/30 border border-slate-700/50 rounded-2xl text-center">
                  <Hammer size={48} className="mx-auto text-slate-500 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">
                    Devam Eden Proje Yok
                  </h3>
                  <p className="text-slate-400">
                    Şu anda ülkenin hiçbir bölgesinde devam eden bir altyapı
                    projesi bulunmuyor. Yeni bir proje başlatmak için bir
                    bakanlığa tıklayın.
                  </p>
                </div>
              );
            }

            let sortedProjects = [...allProjects];
            const getTimestamp = (id: string) => {
              const match = id.match(/_(\d{13})/);
              return match ? parseInt(match[1]) : 0;
            };

            if (projectSort.column === "date") {
              sortedProjects.sort((a, b) => {
                const ta = getTimestamp(a.id);
                const tb = getTimestamp(b.id);
                return projectSort.direction === "asc" ? ta - tb : tb - ta;
              });
            } else if (projectSort.column === "budget") {
              sortedProjects.sort((a, b) =>
                projectSort.direction === "asc"
                  ? a.budget - b.budget
                  : b.budget - a.budget,
              );
            } else if (projectSort.column === "progress") {
              sortedProjects.sort((a, b) =>
                projectSort.direction === "asc"
                  ? a.progress - b.progress
                  : b.progress - a.progress,
              );
            } else if (projectSort.column === "duration") {
              sortedProjects.sort((a, b) =>
                projectSort.direction === "asc"
                  ? a.duration - b.duration
                  : b.duration - a.duration,
              );
            } else if (projectSort.column === "name") {
              sortedProjects.sort((a, b) =>
                projectSort.direction === "asc"
                  ? a.name.localeCompare(b.name)
                  : b.name.localeCompare(a.name),
              );
            } else if (projectSort.column === "ministry") {
              sortedProjects.sort((a, b) =>
                projectSort.direction === "asc"
                  ? a.ministryId.localeCompare(b.ministryId)
                  : b.ministryId.localeCompare(a.ministryId),
              );
            }

            const ITEMS_PER_PAGE = 10;
            const totalPages = Math.ceil(
              sortedProjects.length / ITEMS_PER_PAGE,
            );
            const paginatedProjects = sortedProjects.slice(
              (allProjectsPage - 1) * ITEMS_PER_PAGE,
              allProjectsPage * ITEMS_PER_PAGE,
            );

            const SortHeader = ({
              column,
              label,
            }: {
              column: string;
              label: string;
            }) => (
              <th
                className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-slate-700/50 transition-colors"
                onClick={() =>
                  setProjectSort((prev) => ({
                    column,
                    direction:
                      prev.column === column && prev.direction === "desc"
                        ? "asc"
                        : "desc",
                  }))
                }
              >
                <div className="flex items-center gap-1">
                  {label}
                  {projectSort.column === column && (
                    <span className="text-blue-400">
                      {projectSort.direction === "desc" ? "↓" : "↑"}
                    </span>
                  )}
                </div>
              </th>
            );

            return (
              <div className="space-y-4">
                <div className="overflow-x-auto bg-slate-800 border border-slate-700 rounded-xl">
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                      <tr className="bg-slate-900/50 border-b border-slate-700">
                        <SortHeader column="date" label="#" />
                        <SortHeader column="ministry" label="Kurum" />
                        <SortHeader column="name" label="Proje Adı / Şehir" />
                        <SortHeader column="budget" label="Maliyet" />
                        <SortHeader column="progress" label="İlerleme" />
                        <SortHeader column="duration" label="Kalan Süre" />
                        <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          Durum / Aksiyon
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                      {paginatedProjects.map((project, idx) => {
                        const displayIndex =
                          (allProjectsPage - 1) * ITEMS_PER_PAGE + idx + 1;
                        const ministryData = initialMinistersData.find(
                          (m) => m.id === project.ministryId,
                        );

                        const handleProjectAction = (
                          projectId: string,
                          action: "pause" | "resume" | "cancel",
                        ) => {
                          setState((prev) => {
                            const ministryProjs =
                              prev.ministryProjects?.[project.ministryId] || [];
                            const newProjs = ministryProjs.map((p) => {
                              if (p.id === projectId) {
                                if (action === "pause")
                                  return { ...p, status: "paused" as const };
                                if (action === "resume")
                                  return { ...p, status: "active" as const };
                                if (action === "cancel")
                                  return { ...p, status: "cancelled" as const };
                              }
                              return p;
                            });
                            return {
                              ...prev,
                              ministryProjects: {
                                ...(prev.ministryProjects || {}),
                                [project.ministryId]: newProjs,
                              },
                            };
                          });
                        };

                        return (
                          <tr
                            key={`${project.ministryId}-${project.id}`}
                            className="hover:bg-slate-700/30 transition-colors"
                          >
                            <td className="px-4 py-3 text-slate-400 font-medium">
                              {displayIndex}.
                            </td>
                            <td className="px-4 py-3">
                              <span className="text-xs font-semibold text-blue-400 uppercase bg-blue-500/10 px-2 py-1 rounded-md">
                                {project.ministryId === "valilik"
                                  ? `${project.city} Valiliği`
                                  : project.ministryId === "belediyeler"
                                    ? `${project.city} ${["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Şanlıurfa", "Kocaeli", "Mersin", "Diyarbakır", "Hatay", "Manisa", "Kayseri", "Samsun", "Balıkesir", "Kahramanmaraş", "Van", "Aydın", "Denizli", "Tekirdağ", "Sakarya", "Muğla", "Eskişehir", "Mardin", "Trabzon", "Malatya", "Erzurum", "Ordu"].includes(project.city || "") ? "Büyükşehir Belediyesi" : "Belediyesi"}`
                                    : ministryData?.title.replace(
                                        " Bakanı",
                                        " Bakanlığı",
                                      )}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-white">
                                {project.name}
                              </div>
                              {project.city && (
                                <div className="text-xs text-slate-500">
                                  📍 {project.city}
                                </div>
                              )}
                            </td>
                            <td className="px-4 py-3 font-medium text-emerald-400">
                              {formatMoney(project.budget)}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-white w-10">
                                  % {project.progress.toFixed(0)}
                                </span>
                                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                  <div
                                    className={`h-full ${project.status === "active" ? "bg-blue-500" : "bg-amber-500"}`}
                                    style={{ width: `${project.progress}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-medium text-white">
                              {project.duration > 0
                                ? `${project.duration} Ay`
                                : "Tamamlanıyor"}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <span
                                  className={`text-xs px-2 py-1 rounded-md mr-2 ${project.status === "completed" ? "bg-emerald-500/10 text-emerald-400" : project.status === "active" ? "bg-blue-500/10 text-blue-400" : "bg-amber-500/10 text-amber-400"}`}
                                >
                                  {project.status === "completed"
                                    ? "Tamamlandı"
                                    : project.status === "active"
                                      ? "Yapılıyor"
                                      : "Durduruldu"}
                                </span>
                                {project.status === "active" ? (
                                  <button
                                    onClick={() =>
                                      handleProjectAction(project.id, "pause")
                                    }
                                    className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors"
                                    title="Durdur"
                                  >
                                    <PauseCircle size={18} />
                                  </button>
                                ) : (
                                  <button
                                    onClick={() =>
                                      handleProjectAction(project.id, "resume")
                                    }
                                    className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors"
                                    title="Devam Et"
                                  >
                                    <PlayCircle size={18} />
                                  </button>
                                )}
                                <button
                                  onClick={() =>
                                    handleProjectAction(project.id, "cancel")
                                  }
                                  className="p-1.5 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                  title="İptal Et"
                                >
                                  <Ban size={18} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-4 pt-2">
                    <button
                      disabled={allProjectsPage === 1}
                      onClick={() =>
                        setAllProjectsPage((p) => Math.max(1, p - 1))
                      }
                      className="px-4 py-2 text-sm bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Önceki
                    </button>
                    <span className="text-sm font-medium text-slate-400">
                      Sayfa {allProjectsPage} / {totalPages}
                    </span>
                    <button
                      disabled={allProjectsPage === totalPages}
                      onClick={() =>
                        setAllProjectsPage((p) => Math.min(totalPages, p + 1))
                      }
                      className="px-4 py-2 text-sm bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Sonraki
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {activeTab === "ministers" && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="bg-slate-800/80 border border-slate-700/50 p-5 rounded-2xl flex flex-col gap-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Settings2 size={20} className="text-blue-400" /> Genel Karar
                  Yetki Devri
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Tüm bakanlıklara aynı anda etki edecek genel karar alma
                  yetkisini ayarlayın.
                </p>
              </div>

              {(() => {
                const allDelegations = initialMinistersData.map(
                  (m) => state.ministryDelegation?.[m.id] || "full",
                );
                const isAllFull = allDelegations.every((d) => d === "full");
                const isAllPartial = allDelegations.every(
                  (d) => d === "partial",
                );
                const isAllNone = allDelegations.every((d) => d === "none");

                const handleGlobalDelegationChange = (
                  mode: "full" | "partial" | "none",
                ) => {
                  setState((prev) => {
                    const newDelegation = {
                      ...(prev.ministryDelegation || {}),
                    };
                    initialMinistersData.forEach((m) => {
                      newDelegation[m.id] = mode;
                    });
                    return { ...prev, ministryDelegation: newDelegation };
                  });
                };

                return (
                  <div className="flex flex-col sm:flex-row bg-slate-900/50 p-1.5 rounded-xl border border-slate-700/50 shrink-0 gap-1">
                    <button
                      onClick={() => handleGlobalDelegationChange("full")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isAllFull ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                    >
                      Hepsine Tam Yetki
                    </button>
                    <button
                      onClick={() => handleGlobalDelegationChange("partial")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isAllPartial ? "bg-amber-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                    >
                      Sadece Önemliler
                    </button>
                    <button
                      onClick={() => handleGlobalDelegationChange("none")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isAllNone ? "bg-red-600 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}
                    >
                      Hepsini Ben Seçeceğim
                    </button>
                  </div>
                );
              })()}
            </div>

            {(() => {
              const allDelegations = initialMinistersData.map(
                (m) => state.ministryDelegation?.[m.id] || "full",
              );
              const isAllFull = allDelegations.every((d) => d === "full");
              const isAllPartial = allDelegations.every((d) => d === "partial");

              if (!isAllFull && !isAllPartial) return null;

              const handleGlobalSettingChange = (key: string, val: any) => {
                setState((prev) => {
                  const newSettings = {
                    ...(prev.ministryDelegationSettings || {}),
                  };
                  initialMinistersData.forEach((m) => {
                    newSettings[m.id] = {
                      ...(newSettings[m.id] || {}),
                      [key]: val,
                    };
                  });
                  return { ...prev, ministryDelegationSettings: newSettings };
                });
              };

              // Safely sample first element to show current shared value (assuming they all get updated together by global change)
              const sampleSettings =
                state.ministryDelegationSettings?.[
                  initialMinistersData[0].id
                ] || {};

              return (
                <div className="pt-4 border-t border-slate-700/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {isAllFull && (
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">
                        Genel İnşaat Agresifliği
                      </label>
                      <select
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                        value={sampleSettings.fullAggressiveness || "auto"}
                        onChange={(e) =>
                          handleGlobalSettingChange(
                            "fullAggressiveness",
                            e.target.value,
                          )
                        }
                      >
                        <option value="auto">
                          Otomatik (İhtiyaç ve Bütçeye Göre)
                        </option>
                        <option value="low">
                          Düşük Yoğunluk (Bütçenin %25'i)
                        </option>
                        <option value="medium">
                          Orta Yoğunluk (Bütçenin %50'si)
                        </option>
                        <option value="high">
                          Yüksek Yoğunluk (Bütçenin Tamamı)
                        </option>
                      </select>
                    </div>
                  )}
                  {isAllPartial && (
                    <>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">
                          Genel Onay Eşiği (Maliyet)
                        </label>
                        <select
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                          value={sampleSettings.partialThreshold || 1000000000}
                          onChange={(e) =>
                            handleGlobalSettingChange(
                              "partialThreshold",
                              Number(e.target.value),
                            )
                          }
                        >
                          <option value={500000000}>
                            500 Milyon ₺ ve Üstü
                          </option>
                          <option value={1000000000}>1 Milyar ₺ ve Üstü</option>
                          <option value={2000000000}>2 Milyar ₺ ve Üstü</option>
                          <option value={5000000000}>5 Milyar ₺ ve Üstü</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">
                          Genel Olayları Cevaplama Yetkisi
                        </label>
                        <select
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                          value={sampleSettings.eventAuthority || "manual"}
                          onChange={(e) =>
                            handleGlobalSettingChange(
                              "eventAuthority",
                              e.target.value,
                            )
                          }
                        >
                          <option value="manual">Ben Seçerim (Manuel)</option>
                          <option value="minister">
                            Bakan Planlar (Otomatik)
                          </option>
                        </select>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {initialMinistersData.map((minData) => {
              const currentData = state.ministers[minData.id] || {
                name: minData.defaultName,
                changedThisTurn: false,
              };
              const isChanged = currentData.changedThisTurn;

              return (
                <div
                  key={minData.id}
                  className="bg-slate-800/80 border border-slate-700/50 p-5 rounded-2xl flex flex-col justify-between group hover:border-slate-500/50 transition-colors relative overflow-hidden"
                >
                  <div className="absolute -right-4 -top-2 text-7xl opacity-5 group-hover:opacity-10 transition-all transform group-hover:scale-110 group-hover:-rotate-6 duration-500 pointer-events-none select-none z-0">
                    {emojiMap[minData.id] || '🏛️'}
                  </div>
                  <div
                    className="cursor-pointer flex-1 relative z-10"
                    onClick={() => {
                      setSelectedMinisterProfile(minData.id);
                      setProjectPage(1);
                    }}
                  >
                    <div className="flex justify-between items-start mb-4">
                      {(() => {
                        const shareInfo = budgetShares.find(s => s.id === minData.id);
                        const IconComp = shareInfo && iconMap[shareInfo.icon] ? iconMap[shareInfo.icon] : Building2;
                        const iconColor = shareInfo?.textColor || 'text-blue-400';
                        const iconBgColor = shareInfo?.color ? shareInfo.color.replace('bg-', 'bg-').concat('/10') : 'bg-blue-500/10';
                        const hoverBgColor = shareInfo?.color ? shareInfo.color.replace('bg-', 'bg-').concat('/20') : 'bg-blue-500/20';

                        return (
                          <div className={`p-3 rounded-xl transition-colors ${iconBgColor} group-hover:${hoverBgColor}`}>
                            <IconComp className={iconColor} size={24} />
                          </div>
                        );
                      })()}
                      <div className="flex flex-col items-end gap-2">
                        {isChanged && (
                          <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-lg">
                            Bakan değişti
                          </span>
                        )}
                        <span className="text-xs flex items-center gap-1 text-slate-500 group-hover:text-blue-400 transition-colors">
                          <Eye size={14} /> Bütçe Detayları
                        </span>
                      </div>
                    </div>

                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2 text-balance group-hover:text-slate-300 transition-colors">
                      {minData.title.replace(" Bakanı", " Bakanlığı")}
                    </h3>

                    <p className="text-2xl font-bold text-white mb-1">
                      {formatMoney(
                        subBudgetsAmounts[minData.id]
                          ? Object.values(subBudgetsAmounts[minData.id]).reduce(
                              (a, b) => a + b,
                              0,
                            )
                          : 0,
                      )}
                    </p>
                    <p className="text-sm text-slate-500 mb-6 font-medium">
                      Bakan: {currentData.name}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 relative z-10">
                    <button
                      disabled={isChanged}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMinisterForChange(minData.id);
                        
                        // Generate 3 random names for alternatives
                        const alts: string[] = [];
                        for(let i=0; i<3; i++) {
                          const f = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
                          const l = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
                          alts.push(`${f} ${l}`);
                        }
                        setMinisterAlternatives(alts);
                      }}
                      className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium transition-colors ${
                        isChanged
                          ? "bg-slate-800 text-slate-600 cursor-not-allowed"
                          : "bg-slate-700 hover:bg-slate-600 text-slate-200"
                      }`}
                    >
                      <RefreshCw size={18} />
                      <span>Bakanı Değiştir</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenChat(minData.id);
                      }}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 transition-colors"
                    >
                      <MessageSquare size={18} />
                      <span>İletişim Kur</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Minister Profile Modal */}
      {selectedMinisterProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl overflow-hidden relative flex flex-col max-h-[90vh]">
            <button
              onClick={() => setSelectedMinisterProfile(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white z-10"
            >
              <X size={20} />
            </button>

            {(() => {
              const minData = initialMinistersData.find(
                (m) => m.id === selectedMinisterProfile,
              );
              const currentData = state.ministers[selectedMinisterProfile] || {
                name: minData?.defaultName || "Bilinmiyor",
                changedThisTurn: false,
              };
              const stats =
                currentData.stats || getMinisterStats(currentData.name);

              const currentDelegation =
                state.ministryDelegation?.[selectedMinisterProfile] || "full";
              const currentProjects =
                state.ministryProjects?.[selectedMinisterProfile] || [];

              const handleDelegationChange = (
                mode: "full" | "partial" | "none",
              ) => {
                setState((prev) => ({
                  ...prev,
                  ministryDelegation: {
                    ...(prev.ministryDelegation || {}),
                    [selectedMinisterProfile]: mode,
                  },
                }));
              };

              const handleDelegationSettingChange = (
                settingType:
                  "partialThreshold" | "fullAggressiveness" | "eventAuthority",
                value: any,
              ) => {
                setState((prev) => ({
                  ...prev,
                  ministryDelegationSettings: {
                    ...(prev.ministryDelegationSettings || {}),
                    [selectedMinisterProfile]: {
                      ...(prev.ministryDelegationSettings?.[
                        selectedMinisterProfile
                      ] || {
                        partialThreshold: 1000000000,
                        fullAggressiveness: "auto",
                      }),
                      [settingType]: value,
                    },
                  },
                }));
              };

              const handleProjectAction = (
                projectId: string,
                action: "pause" | "resume" | "cancel",
              ) => {
                if (action === "resume") {
                  const projToResume = currentProjects.find(
                    (p) => p.id === projectId,
                  );
                  if (projToResume) {
                    const projMonthlyCost =
                      projToResume.budget / (projToResume.duration || 1);
                    const projelerYearly =
                      subBudgetsAmounts[selectedMinisterProfile]?.[
                        "projeler"
                      ] || 0;
                    const projelerMonthly = projelerYearly / 12;
                    const currentProjCost = currentProjects
                      .filter((p) => p.status === "active")
                      .reduce(
                        (acc, p) => acc + p.budget / (p.duration || 1),
                        0,
                      );
                    const minRemaining = projelerMonthly - currentProjCost;
                    if (minRemaining < projMonthlyCost) {
                      setState((prev) => ({
                        ...prev,
                        notifications: [
                          ...(prev.notifications || []),
                          {
                            id: Math.random().toString(),
                            message:
                              "Bakanlığın proje fonu bu projeyi devam ettirmek için yetersiz!",
                            type: "error",
                          },
                        ],
                      }));
                      return;
                    }
                  }
                }
                setState((prev) => {
                  const ministryProjs =
                    prev.ministryProjects?.[selectedMinisterProfile] || [];
                  const newProjs = ministryProjs.map((p) => {
                    if (p.id === projectId) {
                      if (action === "pause") return { ...p, status: "paused" as const };
                      if (action === "resume")
                        return { ...p, status: "active" as const };
                      if (action === "cancel")
                        return { ...p, status: "cancelled" as const };
                    }
                    return p;
                  });
                  return {
                    ...prev,
                    ministryProjects: {
                      ...(prev.ministryProjects || {}),
                      [selectedMinisterProfile]: newProjs,
                    },
                  };
                });
              };

              const StatRow = ({
                icon: Icon,
                label,
                value,
                colorClass,
              }: {
                icon: any;
                label: string;
                value: number;
                colorClass: string;
              }) => (
                <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg bg-slate-800 ${colorClass}`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="font-medium text-slate-300">{label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${colorClass.replace("text-", "bg-")}`}
                        style={{ width: `${(value / 20) * 100}%` }}
                      />
                    </div>
                    <span className="font-bold text-white w-8 text-right">
                      {value}/20
                    </span>
                  </div>
                </div>
              );

              return (
                <div className="flex flex-col h-full overflow-hidden">
                  <div className="bg-slate-800 p-6 flex flex-col items-center text-center border-b border-slate-700 relative shrink-0">
                    <div className="absolute inset-0 bg-blue-500/5" />
                    <div className="w-20 h-20 bg-slate-700 border-4 border-slate-800 rounded-full flex items-center justify-center mb-3 relative z-10 shadow-xl">
                      <Building2 size={40} className="text-slate-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white relative z-10">
                      {minData?.title.replace(" Bakanı", " Bakanlığı")}
                    </h3>
                    <p className="text-blue-400 font-medium mt-1 relative z-10">
                      Bakan: {currentData.name}
                    </p>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto">
                    {/* Left Column */}
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Settings2 size={16} /> Bakanlık Yetkinlikleri
                        </h4>
                        <div className="space-y-3">
                          <StatRow
                            icon={Shield}
                            label="Sadakat"
                            value={stats.loyalty}
                            colorClass="text-emerald-400"
                          />
                          <StatRow
                            icon={Activity}
                            label="Yetenek"
                            value={stats.competence}
                            colorClass="text-blue-400"
                          />
                          <StatRow
                            icon={Star}
                            label="Popülarite"
                            value={stats.popularity}
                            colorClass="text-purple-400"
                          />
                          <StatRow
                            icon={Eye}
                            label="Vizyon"
                            value={stats.vision}
                            colorClass="text-amber-400"
                          />
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                          Aylık Proje Fonu Durumu
                        </h4>
                        <div className="mb-6 p-4 bg-slate-800/80 rounded-xl border border-slate-700">
                          {(() => {
                            const projelerYearly =
                              subBudgetsAmounts[selectedMinisterProfile]?.[
                                "projeler"
                              ] || 0;
                            const projelerMonthly = projelerYearly / 12;
                            const currentProjCost = currentProjects
                              .filter((p) => p.status === "active")
                              .reduce(
                                (acc, p) => acc + p.budget / (p.duration || 1),
                                0,
                              );
                            const minRemaining =
                              projelerMonthly - currentProjCost;
                            return (
                              <>
                                <div className="flex justify-between text-sm mb-2">
                                  <span className="text-slate-400">
                                    Aylık Proje Fonu Kapasitesi:
                                  </span>
                                  <span className="font-bold text-white">
                                    {formatMoney(projelerMonthly)}
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm mb-2">
                                  <span className="text-slate-400">
                                    Aktif Proje Giderleri:
                                  </span>
                                  <span className="font-medium text-slate-300">
                                    {formatMoney(currentProjCost)}
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm pt-2 border-t border-slate-700">
                                  <span className="text-slate-300">
                                    Kullanılabilir Proje Fonu:
                                  </span>
                                  <span
                                    className={`font-bold ${minRemaining > 0 ? "text-emerald-400" : "text-red-400"}`}
                                  >
                                    {formatMoney(minRemaining)}
                                  </span>
                                </div>
                              </>
                            );
                          })()}
                        </div>

                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                          Aylık Bütçe Kalemleri
                        </h4>
                        <div className="space-y-3">
                          {(() => {
                            const cats =
                              subBudgetsAmounts[selectedMinisterProfile] || {};
                            const totalCatAmount = Object.values(cats).reduce(
                              (a, b) => a + b,
                              0,
                            );

                            if (Object.keys(cats).length === 0) {
                              return (
                                <p className="text-sm text-slate-400 text-center py-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
                                  Bütçe detayı bulunmuyor.
                                </p>
                              );
                            }

                            return Object.entries(cats).map(
                              ([catId, amount]) => {
                                const catInfo =
                                  ministrySubCategories[
                                    selectedMinisterProfile
                                  ]?.[catId];
                                const catName = catInfo?.name || catId;
                                const percentage =
                                  totalCatAmount > 0
                                    ? (amount / totalCatAmount) * 100
                                    : 0;

                                return (
                                  <div
                                    key={catId}
                                    className="p-3 bg-slate-800 border border-slate-700 rounded-xl"
                                  >
                                    <div className="flex justify-between items-center mb-2">
                                      <h5 className="text-sm font-bold text-white truncate max-w-[70%]">
                                        {catName}
                                      </h5>
                                      <span className="text-sm font-medium text-emerald-400 whitespace-nowrap">
                                        {formatMoney(amount)}
                                      </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                      <div
                                        className="h-full bg-blue-500"
                                        style={{ width: `${percentage}%` }}
                                      />
                                    </div>
                                  </div>
                                );
                              },
                            );
                          })()}
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Settings2 size={16} /> Karar Yetki Devri
                        </h4>
                        <div className="space-y-2">
                          <div
                            className={`rounded-xl border transition-colors ${currentDelegation === "full" ? "bg-blue-600/20 border-blue-500/50" : "bg-slate-800/50 border-slate-700/50"}`}
                          >
                            <button
                              onClick={() => handleDelegationChange("full")}
                              className="w-full p-4 text-left flex items-start gap-3 hover:bg-slate-800/30 rounded-t-xl"
                            >
                              <div
                                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${currentDelegation === "full" ? "border-blue-400" : "border-slate-500"}`}
                              >
                                {currentDelegation === "full" && (
                                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                                )}
                              </div>
                              <div>
                                <div
                                  className={`font-medium ${currentDelegation === "full" ? "text-blue-400" : "text-slate-300"}`}
                                >
                                  Bakana Tam Yetki Ver
                                </div>
                                <div className="text-xs text-slate-500 mt-1">
                                  Bakanlık kendi rutin projelerini bütçesine
                                  göre otomatik başlatır.
                                </div>
                              </div>
                            </button>
                            {currentDelegation === "full" && (
                              <div className="px-11 pb-4 pt-1">
                                <label className="block text-xs font-medium text-slate-400 mb-1">
                                  İnşaat Agresifliği
                                </label>
                                <select
                                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                                  value={
                                    state.ministryDelegationSettings?.[
                                      selectedMinisterProfile
                                    ]?.fullAggressiveness || "auto"
                                  }
                                  onChange={(e) =>
                                    handleDelegationSettingChange(
                                      "fullAggressiveness",
                                      e.target.value,
                                    )
                                  }
                                >
                                  <option value="auto">
                                    Otomatik (İhtiyaç ve Bütçeye Göre)
                                  </option>
                                  <option value="low">
                                    Düşük Yoğunluk (Bütçenin %25'i)
                                  </option>
                                  <option value="medium">
                                    Orta Yoğunluk (Bütçenin %50'si)
                                  </option>
                                  <option value="high">
                                    Yüksek Yoğunluk (Bütçenin Tamamı)
                                  </option>
                                </select>
                              </div>
                            )}
                          </div>

                          <div
                            className={`rounded-xl border transition-colors ${currentDelegation === "partial" ? "bg-blue-600/20 border-blue-500/50" : "bg-slate-800/50 border-slate-700/50"}`}
                          >
                            <button
                              onClick={() => handleDelegationChange("partial")}
                              className="w-full p-4 text-left flex items-start gap-3 hover:bg-slate-800/30 rounded-t-xl"
                            >
                              <div
                                className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${currentDelegation === "partial" ? "border-blue-400" : "border-slate-500"}`}
                              >
                                {currentDelegation === "partial" && (
                                  <div className="w-2 h-2 bg-blue-400 rounded-full" />
                                )}
                              </div>
                              <div>
                                <div
                                  className={`font-medium ${currentDelegation === "partial" ? "text-blue-400" : "text-slate-300"}`}
                                >
                                  Önemli Kararları Bana Sor
                                </div>
                                <div className="text-xs text-slate-500 mt-1">
                                  Büyük bütçeli projelerde onayınız beklenir,
                                  rutin olanları bakan halleder.
                                </div>
                              </div>
                            </button>
                            {currentDelegation === "partial" && (
                              <div className="px-11 pb-4 pt-1 space-y-4">
                                <div>
                                  <label className="block text-xs font-medium text-slate-400 mb-1">
                                    Onay Eşiği (Maliyet)
                                  </label>
                                  <select
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                                    value={
                                      state.ministryDelegationSettings?.[
                                        selectedMinisterProfile
                                      ]?.partialThreshold || 1000000000
                                    }
                                    onChange={(e) =>
                                      handleDelegationSettingChange(
                                        "partialThreshold",
                                        Number(e.target.value),
                                      )
                                    }
                                  >
                                    <option value={500000000}>
                                      500 Milyon ₺ ve Üstü
                                    </option>
                                    <option value={1000000000}>
                                      1 Milyar ₺ ve Üstü
                                    </option>
                                    <option value={2000000000}>
                                      2 Milyar ₺ ve Üstü
                                    </option>
                                    <option value={5000000000}>
                                      5 Milyar ₺ ve Üstü
                                    </option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-slate-400 mb-1">
                                    Olayları Cevaplama Yetkisi
                                  </label>
                                  <select
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500 transition-colors"
                                    value={
                                      state.ministryDelegationSettings?.[
                                        selectedMinisterProfile
                                      ]?.eventAuthority || "manual"
                                    }
                                    onChange={(e) =>
                                      handleDelegationSettingChange(
                                        "eventAuthority",
                                        e.target.value,
                                      )
                                    }
                                  >
                                    <option value="manual">
                                      Ben Seçerim (Manuel)
                                    </option>
                                    <option value="minister">
                                      Bakan Planlar (Otomatik)
                                    </option>
                                  </select>
                                </div>
                              </div>
                            )}
                          </div>

                          <button
                            onClick={() => handleDelegationChange("none")}
                            className={`w-full p-4 rounded-xl border text-left flex items-start gap-3 transition-colors ${currentDelegation === "none" ? "bg-blue-600/20 border-blue-500/50" : "bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"}`}
                          >
                            <div
                              className={`mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${currentDelegation === "none" ? "border-blue-400" : "border-slate-500"}`}
                            >
                              {currentDelegation === "none" && (
                                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                              )}
                            </div>
                            <div>
                              <div
                                className={`font-medium ${currentDelegation === "none" ? "text-blue-400" : "text-slate-300"}`}
                              >
                                Her Şeyle İlgilenmek İstiyorum
                              </div>
                              <div className="text-xs text-slate-500 mt-1">
                                Bütün projeleri ben seçip başlatacağım.
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                            <Hammer size={16} /> Bakanlık Projeleri
                          </h4>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-slate-400 bg-slate-800 px-2 py-1 rounded-md">
                              {
                                currentProjects.filter(
                                  (p) =>
                                    p.status === "active" ||
                                    p.status === "paused",
                                ).length
                              }{" "}
                              Aktif /{" "}
                              {
                                currentProjects.filter(
                                  (p) => p.status === "completed",
                                ).length
                              }{" "}
                              Tamamlanan
                            </span>
                            <button
                              onClick={() =>
                                setShowNewProjectModal(selectedMinisterProfile)
                              }
                              className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-2 py-1 rounded-md transition-colors font-medium flex items-center gap-1"
                            >
                              + Yeni
                            </button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {(() => {
                            const activeProjectsList = currentProjects.filter(
                              (p) =>
                                p.status !== "cancelled" &&
                                p.status !== "completed",
                            );
                            const ITEMS_PER_PAGE = 10;
                            const totalPages = Math.ceil(
                              activeProjectsList.length / ITEMS_PER_PAGE,
                            );
                            const paginatedProjects = activeProjectsList.slice(
                              (projectPage - 1) * ITEMS_PER_PAGE,
                              projectPage * ITEMS_PER_PAGE,
                            );

                            if (activeProjectsList.length === 0) {
                              return (
                                <div className="p-6 bg-slate-800/30 border border-slate-700/50 rounded-xl text-center">
                                  <p className="text-sm text-slate-400">
                                    Şu anda yürütülen bir bakanlık projesi
                                    bulunmuyor.
                                  </p>
                                </div>
                              );
                            }

                            return (
                              <>
                                {paginatedProjects.map((project, idx) => {
                                  const displayIndex =
                                    (projectPage - 1) * ITEMS_PER_PAGE +
                                    idx +
                                    1;
                                  return (
                                    <div
                                      key={project.id}
                                      className="p-4 bg-slate-800 border border-slate-700 rounded-xl"
                                    >
                                      <div className="flex justify-between items-start mb-2">
                                        <div>
                                          <h5 className="font-medium text-white">
                                            {displayIndex}. {project.name}
                                          </h5>
                                          <p className="text-xs text-slate-400 mt-0.5">
                                            Toplam Maliyet:{" "}
                                            {formatMoney(project.budget)}
                                          </p>
                                        </div>
                                        <div className="flex gap-1">
                                          {project.status === "completed" ? (
                                            <span className="text-xs text-emerald-400 font-medium px-2 py-1 bg-emerald-500/10 rounded-md">
                                              Tamamlandı
                                            </span>
                                          ) : (
                                            <>
                                              {project.status === "active" ? (
                                                <button
                                                  onClick={() =>
                                                    handleProjectAction(
                                                      project.id,
                                                      "pause",
                                                    )
                                                  }
                                                  className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors"
                                                  title="Durdur"
                                                >
                                                  <PauseCircle size={18} />
                                                </button>
                                              ) : (
                                                <button
                                                  onClick={() =>
                                                    handleProjectAction(
                                                      project.id,
                                                      "resume",
                                                    )
                                                  }
                                                  className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors"
                                                  title="Devam Et"
                                                >
                                                  <PlayCircle size={18} />
                                                </button>
                                              )}
                                              <button
                                                onClick={() =>
                                                  handleProjectAction(
                                                    project.id,
                                                    "cancel",
                                                  )
                                                }
                                                className="p-1.5 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                                title="İptal Et"
                                              >
                                                <Ban size={18} />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                      <div className="mt-3">
                                        <div className="flex justify-between text-xs mb-1">
                                          <span
                                            className={
                                              project.status === "completed"
                                                ? "text-emerald-400"
                                                : project.status === "active"
                                                  ? "text-blue-400"
                                                  : "text-amber-400"
                                            }
                                          >
                                            {project.status === "completed"
                                              ? "Tamamlandı"
                                              : project.status === "active"
                                                ? "Yapılıyor"
                                                : "Durduruldu"}
                                          </span>
                                          <span className="text-slate-400">
                                            % {project.progress.toFixed(0)}
                                          </span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                                          <div
                                            className={`h-full ${project.status === "completed" ? "bg-emerald-500" : project.status === "active" ? "bg-blue-500" : "bg-amber-500"}`}
                                            style={{
                                              width: `${project.progress}%`,
                                            }}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                                {totalPages > 1 && (
                                  <div className="flex justify-center items-center gap-4 mt-6">
                                    <button
                                      disabled={projectPage === 1}
                                      onClick={() =>
                                        setProjectPage((p) =>
                                          Math.max(1, p - 1),
                                        )
                                      }
                                      className="px-3 py-1.5 text-xs bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      Önceki
                                    </button>
                                    <span className="text-xs font-medium text-slate-400">
                                      Sayfa {projectPage} / {totalPages}
                                    </span>
                                    <button
                                      disabled={projectPage === totalPages}
                                      onClick={() =>
                                        setProjectPage((p) =>
                                          Math.min(totalPages, p + 1),
                                        )
                                      }
                                      className="px-3 py-1.5 text-xs bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                      Sonraki
                                    </button>
                                  </div>
                                )}
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* New Project Modal */}
      {showNewProjectModal &&
        (() => {
          const struct = MINISTRY_STRUCTURES[showNewProjectModal]?.find(
            (s) => s.id === newProjectForm.structureId,
          );
          const currentProjectsInModal =
            state.ministryProjects?.[showNewProjectModal] || [];
          const currentProjectMonthlyCost = currentProjectsInModal
            .filter((p: any) => p.status === "active")
            .reduce(
              (acc: number, p: any) => acc + p.budget / (p.duration || 1),
              0,
            );

          const projelerYearly =
            subBudgetsAmounts[showNewProjectModal]?.["projeler"] || 0;
          const modalAllocated = projelerYearly / 12;
          const modalSpent = currentProjectMonthlyCost;
          const modalRemaining = modalAllocated - modalSpent;

          let newProjCost = 0;
          let newProjDur = 1;
          if (struct) {
            const targetLevel = newProjectForm.targetLevel || 1;
            const buildType = newProjectForm.buildType;
            let costMultiplier = 1;

            if (struct.maxLevel && struct.maxLevel > 1) {
              if (buildType === "upgrade") {
                let totalUpgradeCost = 0;
                for (let i = newProjectForm.sourceLevel; i < targetLevel; i++) {
                  totalUpgradeCost += struct.upgradeCostMultipliers?.[i] || 1;
                }
                costMultiplier = totalUpgradeCost;
              } else {
                costMultiplier =
                  struct.levelCostMultipliers?.[targetLevel - 1] || 1;
              }
            }

            newProjCost =
              struct.baseCost * costMultiplier * (state.priceIndex || 1.0);
            if (newProjectForm.accelerated) newProjCost *= 2;

            newProjDur = struct.baseDuration;
            if (newProjectForm.accelerated)
              newProjDur = Math.max(1, Math.floor(newProjDur / 2));
          }

          const newProjMonthlyCost = newProjCost / newProjDur;

          const canAfford = modalRemaining >= newProjMonthlyCost;

          let cityCap = { current: 0, max: 1 };
          let isCityFull = false;
          if (newProjectForm.city) {
            cityCap = getCityCapacity(newProjectForm.city, state);
            isCityFull = cityCap.current >= cityCap.max;
          }

          return (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md overflow-hidden relative p-6">
                <button
                  onClick={() => {
                    setShowNewProjectModal(null);
                    setNewProjectForm({
                      city: "",
                      structureId: "",
                      targetLevel: 1,
                      buildType: "scratch",
                      sourceLevel: 0,
                      accelerated: false,
                    });
                  }}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white"
                >
                  <X size={20} />
                </button>
                <h3 className="text-xl font-bold text-white mb-4">
                  Yeni Proje Başlat
                </h3>

                <div className="mb-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Aylık Proje Fonu:</span>
                    <span className="font-medium text-white">
                      {formatMoney(modalAllocated)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">
                      Aktif Proje Giderleri:
                    </span>
                    <span className="font-medium text-slate-300">
                      {formatMoney(modalSpent)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm pt-1 border-t border-slate-700 mt-2">
                    <span className="text-slate-300">Kalan Fon:</span>
                    <span
                      className={`font-bold ${modalRemaining > 0 ? "text-emerald-400" : "text-red-400"}`}
                    >
                      {formatMoney(modalRemaining)}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">
                      Şehir
                    </label>
                    <select
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500 transition-colors"
                      value={newProjectForm.city}
                      onChange={(e) =>
                        setNewProjectForm((p) => ({
                          ...p,
                          city: e.target.value,
                          targetLevel: 1,
                          buildType: "scratch",
                        }))
                      }
                    >
                      <option value="">-- Şehir Seçin --</option>
                      {TR_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      İnşaat Türü
                    </label>
                    <div className="flex gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() =>
                          setNewProjectForm((p) => ({
                            ...p,
                            buildType: "scratch",
                            structureId: "",
                            targetLevel: 1,
                          }))
                        }
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${newProjectForm.buildType === "scratch" ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
                      >
                        Sıfırdan İnşa Et
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setNewProjectForm((p) => ({
                            ...p,
                            buildType: "upgrade",
                            structureId: "",
                            targetLevel: 2,
                          }))
                        }
                        className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors ${newProjectForm.buildType === "upgrade" ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
                      >
                        Mevcut Yapıyı Geliştir
                      </button>
                    </div>
                  </div>

                  {newProjectForm.buildType === "scratch" && (
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">
                        Yapı Tipi
                      </label>
                      <select
                        className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500 transition-colors"
                        value={newProjectForm.structureId}
                        onChange={(e) =>
                          setNewProjectForm((p) => ({
                            ...p,
                            structureId: e.target.value,
                            targetLevel: 1,
                          }))
                        }
                      >
                        <option value="">-- Yapı Seçin --</option>
                        {(MINISTRY_STRUCTURES[showNewProjectModal] || []).map(
                          (s) => (
                            <option key={s.id} value={s.id}>
                              {s.name} ({s.baseDuration} Ay -{" "}
                              {formatMoney(
                                s.baseCost * (state.priceIndex || 1.0),
                              )}
                              )
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                  )}

                  {newProjectForm.buildType === "upgrade" &&
                    newProjectForm.city &&
                    (() => {
                      let upgradableStructures: {
                        id: string;
                        name: string;
                        structDef: any;
                        lvl: number;
                        count: number;
                      }[] = [];
                      const cityObj = {
                        name: newProjectForm.city,
                        plateNumber: TR_CITIES.indexOf(newProjectForm.city) + 1,
                      };
                      const cityData = generateCityData(cityObj as any, state);

                      const minStructures =
                        MINISTRY_STRUCTURES[showNewProjectModal] || [];
                      for (const s of minStructures) {
                        if (s.maxLevel && s.maxLevel > 1) {
                          for (let i = 1; i < s.maxLevel; i++) {
                            const lvlName =
                              s.levelNames?.[i - 1] ||
                              `${s.name} (Seviye ${i})`;
                            let count = 0;
                            for (const min of cityData.completedStructuresByMinistry) {
                              const found = min.structures.find(
                                (cs) => cs.name === lvlName,
                              );
                              if (found) count += found.count;
                            }
                            if (count > 0) {
                              upgradableStructures.push({
                                id: s.id,
                                name: lvlName,
                                structDef: s,
                                lvl: i,
                                count,
                              });
                            }
                          }
                        }
                      }

                      if (upgradableStructures.length === 0) {
                        return (
                          <div className="text-sm text-amber-400 p-3 bg-amber-400/10 rounded-xl border border-amber-400/20">
                            Bu şehirde geliştirilebilecek mevcut bir yapı
                            bulunmuyor.
                          </div>
                        );
                      }

                      return (
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-1">
                            Geliştirilecek Yapı
                          </label>
                          <select
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-blue-500 transition-colors"
                            value={
                              newProjectForm.structureId
                                ? `${newProjectForm.structureId}|${newProjectForm.sourceLevel}`
                                : ""
                            }
                            onChange={(e) => {
                              const val = e.target.value;
                              if (!val) {
                                setNewProjectForm((p) => ({
                                  ...p,
                                  structureId: "",
                                  sourceLevel: 1,
                                  targetLevel: 2,
                                }));
                                return;
                              }
                              const [sId, sLvl] = val.split("|");
                              setNewProjectForm((p) => ({
                                ...p,
                                structureId: sId,
                                sourceLevel: parseInt(sLvl),
                                targetLevel: parseInt(sLvl) + 1,
                              }));
                            }}
                          >
                            <option value="">-- Yapı Seçin --</option>
                            {upgradableStructures.map((us) => (
                              <option
                                key={`${us.id}|${us.lvl}`}
                                value={`${us.id}|${us.lvl}`}
                              >
                                {us.name} ({us.count} adet)
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })()}

                  {struct &&
                    struct.maxLevel &&
                    struct.maxLevel > 1 &&
                    newProjectForm.structureId &&
                    (() => {
                      return (
                        <div className="p-3 bg-slate-800 border border-slate-700 rounded-xl space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">
                              Hedef Seviye
                            </label>
                            <div className="flex gap-2">
                              {Array.from({ length: struct.maxLevel }).map(
                                (_, i) => {
                                  const lvl = i + 1;
                                  const levelName =
                                    struct.levelNames?.[i] || `Seviye ${lvl}`;
                                  const isDisabled =
                                    newProjectForm.buildType === "upgrade" &&
                                    lvl <= newProjectForm.sourceLevel;
                                  return (
                                    <button
                                      type="button"
                                      key={lvl}
                                      disabled={isDisabled}
                                      onClick={() =>
                                        setNewProjectForm((p) => ({
                                          ...p,
                                          targetLevel: lvl,
                                        }))
                                      }
                                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-colors disabled:opacity-30 ${newProjectForm.targetLevel === lvl ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}
                                    >
                                      {levelName}
                                    </button>
                                  );
                                },
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                  <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-xl border border-slate-700">
                    <input
                      type="checkbox"
                      id="accelerated"
                      checked={newProjectForm.accelerated}
                      onChange={(e) =>
                        setNewProjectForm((p) => ({
                          ...p,
                          accelerated: e.target.checked,
                        }))
                      }
                      className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500"
                    />
                    <label
                      htmlFor="accelerated"
                      className="text-sm font-medium text-slate-300"
                    >
                      Hızlı İnşaat (2x Maliyet, Yarı Süre)
                    </label>
                  </div>

                  {struct &&
                    newProjectForm.structureId &&
                    (() => {
                      const empCapacity = getEmploymentCapacity(struct);
                      let multiplier = 1;
                      if (newProjectForm.buildType === "upgrade") {
                        const targetMult =
                          struct.levelEffectsMultipliers?.[
                            newProjectForm.targetLevel - 1
                          ] || 1;
                        const sourceMult =
                          struct.levelEffectsMultipliers?.[
                            newProjectForm.sourceLevel - 1
                          ] || 0;
                        multiplier = targetMult - sourceMult;
                      } else {
                        multiplier =
                          struct.levelEffectsMultipliers?.[
                            newProjectForm.targetLevel - 1
                          ] || 1;
                      }
                      const totalJobs = Math.floor(empCapacity * multiplier);

                      return (
                        <div className="p-3 bg-emerald-900/20 border border-emerald-800/30 rounded-xl flex items-center justify-between">
                          <span className="text-sm font-medium text-emerald-400">
                            İstihdam Etkisi (Yeni İş İmkanı)
                          </span>
                          <span className="text-sm font-bold text-emerald-300">
                            +{totalJobs.toLocaleString("tr-TR")} Kişi
                          </span>
                        </div>
                      );
                    })()}

                  <button
                    disabled={
                      !newProjectForm.city ||
                      !newProjectForm.structureId ||
                      !canAfford ||
                      isCityFull
                    }
                    onClick={() => {
                      if (state.constructionBan) {
                        setState((prev) => ({
                          ...prev,
                          notifications: [
                            ...(prev.notifications || []),
                            {
                              id: Math.random().toString(),
                              message: "İnşaat yasağı aktif! Yeni bir proje başlatılamaz.",
                              type: "error",
                            },
                          ],
                        }));
                        return;
                      }

                      const struct = MINISTRY_STRUCTURES[
                        showNewProjectModal
                      ].find((s) => s.id === newProjectForm.structureId);
                      if (!struct) return;

                      const newProj = {
                        id: `proj_${showNewProjectModal}_${Date.now()}`,
                        name: `${newProjectForm.city} ${struct.levelNames ? struct.levelNames[newProjectForm.targetLevel - 1] : struct.name}${newProjectForm.buildType === "upgrade" ? " (Geliştirme)" : ""}`,
                        status: "active" as const,
                        budget: newProjCost,
                        progress: 0,
                        duration: newProjDur,
                        city: newProjectForm.city,
                        structureType: struct.id,
                        accelerated: newProjectForm.accelerated,
                        targetLevel: newProjectForm.targetLevel,
                        isUpgrade: newProjectForm.buildType === "upgrade",
                        sourceLevel:
                          newProjectForm.buildType === "upgrade"
                            ? newProjectForm.sourceLevel
                            : undefined,
                      };

                      setState((prev) => {
                        const existing =
                          prev.ministryProjects?.[showNewProjectModal] || [];
                        return {
                          ...prev,
                          ministryProjects: {
                            ...(prev.ministryProjects || {}),
                            [showNewProjectModal]: [...existing, newProj],
                          },
                        };
                      });

                      setShowNewProjectModal(null);
                      setNewProjectForm({
                        city: "",
                        structureId: "",
                        targetLevel: 1,
                        buildType: "scratch",
                        sourceLevel: 0,
                        accelerated: false,
                      });
                    }}
                    className={`w-full py-3 rounded-xl font-bold transition-colors mt-2 ${
                      !newProjectForm.city ||
                      !newProjectForm.structureId ||
                      !canAfford ||
                      isCityFull
                        ? "bg-slate-700 text-slate-500 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    }`}
                  >
                    {!canAfford
                      ? "Bütçe Yetersiz"
                      : isCityFull
                        ? "Şehir Kapasitesi Dolu"
                        : "Projeyi Başlat"}
                  </button>

                  {!canAfford && newProjectForm.structureId && (
                    <p className="text-xs text-red-400 text-center mt-2">
                      Bakanlığın kullanılabilir bütçesi bu proje için yetersiz.
                    </p>
                  )}
                  {isCityFull && newProjectForm.city && (
                    <p className="text-xs text-red-400 text-center mt-2">
                      Bu şehir inşaat kapasitesine ulaştı ({cityCap.current}/
                      {cityCap.max}). Başka şehir seçin.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      {/* Change Minister Modal */}
      {selectedMinisterForChange && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden relative">
            <button
              onClick={() => setSelectedMinisterForChange(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2">
                Alternatif İsimler
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Bu makam için düşünülen adaylar aşağıdadır. Değişiklikten sonra
                bir ay boyunca bu bakanı değiştiremezsiniz.
              </p>

              <div className="space-y-3">
                {ministerAlternatives.map((altName) => {
                    const currentName =
                      state.ministers[selectedMinisterForChange!]?.name;
                    if (altName === currentName) return null;

                    const stats = getMinisterStats(altName);

                    return (
                      <button
                        key={altName}
                        onClick={() =>
                          handleChangeMinister(
                            selectedMinisterForChange,
                            altName,
                          )
                        }
                        className="w-full text-left flex flex-col p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 hover:bg-blue-600/20 hover:border-blue-500/50 transition-all group"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-700 rounded-lg group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                              <UserCircle size={20} />
                            </div>
                            <span className="font-semibold text-slate-200">
                              {altName}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                            Ata <ChevronRight size={14} />
                          </span>
                        </div>

                        <div className="grid grid-cols-4 gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">
                          <div className="flex flex-col items-center bg-slate-900/50 rounded py-1.5">
                            <span className="text-emerald-400 text-sm mb-0.5">
                              {stats.loyalty}
                            </span>
                            Sadakat
                          </div>
                          <div className="flex flex-col items-center bg-slate-900/50 rounded py-1.5">
                            <span className="text-blue-400 text-sm mb-0.5">
                              {stats.competence}
                            </span>
                            Yetenek
                          </div>
                          <div className="flex flex-col items-center bg-slate-900/50 rounded py-1.5">
                            <span className="text-purple-400 text-sm mb-0.5">
                              {stats.popularity}
                            </span>
                            Popülarite
                          </div>
                          <div className="flex flex-col items-center bg-slate-900/50 rounded py-1.5">
                            <span className="text-amber-400 text-sm mb-0.5">
                              {stats.vision}
                            </span>
                            Vizyon
                          </div>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {selectedMinisterForChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden relative">
            <button
              onClick={() => {
                setSelectedMinisterForChat(null);
                setChatStage("options");
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>

            <div className="p-6 bg-slate-800/30 border-b border-slate-800">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <UserCircle className="text-blue-400" size={28} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {state.ministers[selectedMinisterForChat]?.name ||
                      initialMinistersData.find(
                        (m) => m.id === selectedMinisterForChat,
                      )?.defaultName}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {
                      initialMinistersData.find(
                        (m) => m.id === selectedMinisterForChat,
                      )?.title
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6">
              {chatStage === "options" ? (
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                  <p className="text-slate-300 font-medium mb-4 sticky top-0 bg-slate-900 py-2">
                    Bir diyalog seçiniz:
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        setSelectedDialogueId("dynamic_suggestion");
                        setChatStage("response");
                      }}
                      className="w-full text-left p-4 rounded-xl border border-blue-700/50 bg-blue-900/20 hover:bg-blue-800/30 hover:border-blue-600 transition-all text-blue-100 font-medium"
                    >
                      "Sayın Bakanım, bakanlığınızla ilgili acil çıkarmamızı
                      önerdiğiniz bir yasa tasarısı var mı?"
                    </button>
                    {initialMinistersData
                      .find((m) => m.id === selectedMinisterForChat)
                      ?.dialogues.map((dialogue) => (
                        <button
                          key={dialogue.id}
                          onClick={() => {
                            setSelectedDialogueId(dialogue.id);
                            setChatStage("response");
                          }}
                          className="w-full text-left p-4 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-700 hover:border-slate-600 transition-all text-slate-200"
                        >
                          "{dialogue.playerText}"
                        </button>
                      ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {(() => {
                    const minister = initialMinistersData.find(
                      (m) => m.id === selectedMinisterForChat,
                    );
                    let playerText = "";
                    let ministerResponse = "";

                    if (selectedDialogueId === "dynamic_suggestion") {
                      playerText =
                        "Sayın Bakanım, bakanlığınızla ilgili acil çıkarmamızı önerdiğiniz bir yasa tasarısı var mı?";
                      ministerResponse = dynamicSuggestedPolicy
                        ? `Efendim, son gelişmeleri değerlendirdiğimde acilen "${dynamicSuggestedPolicy.title}" yasasını meclise taşımamız gerektiğini düşünüyorum. Bu adım, bakanlığımın hedefleri açısından oldukça kritiktir.`
                        : `Şu an için bakanlığımızda işler rayında ilerliyor efendim, yeni ve acil bir yasa talebimiz bulunmamaktadır. Çalışmalarımıza devam ediyoruz.`;
                    } else {
                      const dialogue = minister?.dialogues.find(
                        (d) => d.id === selectedDialogueId,
                      );
                      playerText = dialogue?.playerText || "";
                      ministerResponse = dialogue?.ministerResponse || "";
                    }

                    return (
                      <>
                        <div className="flex gap-4">
                          <div className="w-8 h-8 rounded-full bg-slate-700 flex-shrink-0 flex items-center justify-center text-xs font-bold text-slate-400">
                            SİZ
                          </div>
                          <div className="bg-blue-600/20 border border-blue-500/30 text-blue-100 p-4 rounded-2xl rounded-tl-sm text-sm">
                            {playerText}
                          </div>
                        </div>

                        <div className="flex gap-4">
                          <div className="bg-slate-800 border border-slate-700 text-slate-200 p-4 rounded-2xl rounded-tr-sm text-sm">
                            {ministerResponse}
                          </div>
                          <div className="w-8 h-8 rounded-full bg-blue-900 flex-shrink-0 flex items-center justify-center text-xs font-bold text-blue-300">
                            BAK
                          </div>
                        </div>
                      </>
                    );
                  })()}

                  <div className="pt-4 border-t border-slate-800 flex gap-3">
                    <button
                      onClick={() => setChatStage("options")}
                      className="w-1/2 py-3 rounded-xl font-medium border border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-300 transition-colors"
                    >
                      Geri Dön
                    </button>
                    <button
                      onClick={() => {
                        setSelectedMinisterForChat(null);
                        setChatStage("options");
                        setSelectedDialogueId(null);
                      }}
                      className="w-1/2 py-3 rounded-xl font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                    >
                      Görüşmeyi Sonlandır
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
