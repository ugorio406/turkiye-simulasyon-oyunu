import { GameState, GameStatistics } from "../types";

export function calculateStatisticsEffects(
  prevState: GameState
): Partial<GameState> {
  const oldStats = prevState.statistics || {
      lifeExpectancy: 78.6,
      infantMortality: 9.2,
      doctorPerCapita: 2.2,
      hospitalBedCapacity: 28,
      generalHealthIndex: 65,

      literacyRate: 97.4,
      pisaScores: 468,
      universityQualityIndex: 45,
      rdSpendingGdp: 1.09,
      innovationIndex: 40,

      internetAccessRate: 85,
      fiberInfrastructure: 30,
      cleanEnergyUsage: 54,
      technologyExport: 3.2,
      publicTransportEfficiency: 60,

      greenSpacePerCapita: 6.5,
      airQualityIndex: 45,
      recyclingRate: 22,
      disasterReadiness: 35,
      housingAffordability: 40,

      humanDevelopmentIndex: 0.838,
      genderEqualityIndex: 55,
      pressFreedomIndex: 30,
      culturalConsumption: 25,
      sportingSuccess: 50,

      crimeRate: 4.2,
      justiceEfficiency: 40,
      transparencyIndex: 35,
      socialTrust: 20,
      civicParticipation: 15,
  };

  // Base factors
  const ecoFactor = Math.max(0, 100 - prevState.inflation - prevState.unemployment + (prevState.gdpGrowth * 5));
  const eduFactor = prevState.sociology.educationLevels.university + prevState.sociology.educationLevels.highSchool * 0.5;
  const healthFactor = (prevState.publicSupport + prevState.stability) / 2;
  const justiceFactor = Math.max(0, 100 - prevState.corruption + prevState.psychology.trustInJustice * 0.5);
  const freedomFactor = Math.max(0, 100 - prevState.authority + prevState.sociology.womenEmployment);
  
  // Calculate target values
  const targetStats = {
    lifeExpectancy: 70 + (healthFactor * 0.1) + (ecoFactor * 0.05),
    infantMortality: Math.max(2, 15 - (healthFactor * 0.1)),
    doctorPerCapita: 1.5 + (healthFactor * 0.02) + (eduFactor * 0.01),
    hospitalBedCapacity: 20 + (healthFactor * 0.2),
    generalHealthIndex: Math.min(100, healthFactor * 0.8 + ecoFactor * 0.2),

    literacyRate: Math.min(100, 85 + (eduFactor * 0.3)),
    pisaScores: 350 + (eduFactor * 3) + (ecoFactor * 1.5),
    universityQualityIndex: Math.min(100, 30 + (eduFactor * 0.5) + (freedomFactor * 0.2)),
    rdSpendingGdp: 0.5 + (ecoFactor * 0.015),
    innovationIndex: Math.min(100, 20 + (eduFactor * 0.4) + (ecoFactor * 0.4)),

    internetAccessRate: Math.min(100, 60 + (ecoFactor * 0.4)),
    fiberInfrastructure: Math.min(100, 20 + (ecoFactor * 0.5)),
    cleanEnergyUsage: Math.min(100, 30 + (healthFactor * 0.3)),
    technologyExport: 1.5 + (ecoFactor * 0.05),
    publicTransportEfficiency: Math.min(100, 40 + (ecoFactor * 0.3) + (healthFactor * 0.3)),

    greenSpacePerCapita: 4 + (healthFactor * 0.05),
    airQualityIndex: Math.min(100, 30 + (healthFactor * 0.4) + (ecoFactor > 50 ? 10 : 0)),
    recyclingRate: Math.min(100, 10 + (eduFactor * 0.4)),
    disasterReadiness: Math.min(100, 20 + (healthFactor * 0.4) + (justiceFactor * 0.2)),
    housingAffordability: Math.max(0, 100 - prevState.inflation * 1.5 - prevState.interestRate * 0.5),

    humanDevelopmentIndex: Math.min(1, 0.6 + (healthFactor * 0.002) + (eduFactor * 0.001) + (ecoFactor * 0.001)),
    genderEqualityIndex: Math.min(100, 30 + prevState.sociology.womenEmployment * 1.2),
    pressFreedomIndex: Math.min(100, 100 - prevState.authority * 0.8 + justiceFactor * 0.2),
    culturalConsumption: Math.min(100, 15 + (ecoFactor * 0.3) + (eduFactor * 0.3)),
    sportingSuccess: Math.min(100, 30 + (healthFactor * 0.3) + (ecoFactor * 0.2)),

    crimeRate: Math.max(0.5, 8 - (justiceFactor * 0.05) - (ecoFactor * 0.02) + (prevState.socialTension * 0.05)),
    justiceEfficiency: Math.min(100, 20 + (justiceFactor * 0.6) - (prevState.corruption * 0.3)),
    transparencyIndex: Math.max(0, 100 - prevState.corruption),
    socialTrust: Math.min(100, 100 - prevState.socialTension * 0.8),
    civicParticipation: Math.min(100, 10 + (freedomFactor * 0.4) + (eduFactor * 0.3)),
  };

  const getCompetenceRateMod = (minId: string, isPositiveChange: boolean) => {
    if (!prevState.ministers || !prevState.ministers[minId]) return 1.0;
    const minData = prevState.ministers[minId];
    const name = minData.name || "";
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = ((hash << 5) - hash) + name.charCodeAt(i);
        hash |= 0;
    }
    const seededRandom = (seed: number) => {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    const comp = minData.stats?.competence || (Math.floor(seededRandom(hash + 2) * 15) + 5);
    // 12.5 is average. If comp is 20, bonus is 0.75. So rate can be 1.75x if good, 0.25x if bad.
    const bonus = (comp - 12.5) / 10; 
    if (isPositiveChange) {
      return Math.max(0.1, 1.0 + bonus); // up to 1.75x faster
    } else {
      return Math.max(0.1, 1.0 - bonus); // up to 0.25x slower degradation
    }
  };

  const statMinistries: Record<string, { min: string, goodIsUp: boolean }> = {
    lifeExpectancy: { min: "saglik", goodIsUp: true },
    infantMortality: { min: "saglik", goodIsUp: false },
    doctorPerCapita: { min: "saglik", goodIsUp: true },
    hospitalBedCapacity: { min: "saglik", goodIsUp: true },
    generalHealthIndex: { min: "saglik", goodIsUp: true },

    literacyRate: { min: "egitim", goodIsUp: true },
    pisaScores: { min: "egitim", goodIsUp: true },
    universityQualityIndex: { min: "egitim", goodIsUp: true },
    rdSpendingGdp: { min: "egitim", goodIsUp: true },
    innovationIndex: { min: "egitim", goodIsUp: true },

    internetAccessRate: { min: "ulastirma", goodIsUp: true },
    fiberInfrastructure: { min: "ulastirma", goodIsUp: true },
    cleanEnergyUsage: { min: "enerji", goodIsUp: true },
    technologyExport: { min: "sanayi_teknoloji", goodIsUp: true },
    publicTransportEfficiency: { min: "ulastirma", goodIsUp: true },

    greenSpacePerCapita: { min: "cevre_sehircilik", goodIsUp: true },
    airQualityIndex: { min: "cevre_sehircilik", goodIsUp: true },
    recyclingRate: { min: "cevre_sehircilik", goodIsUp: true },
    disasterReadiness: { min: "icisleri", goodIsUp: true },
    housingAffordability: { min: "maliye", goodIsUp: true },

    humanDevelopmentIndex: { min: "egitim", goodIsUp: true },
    genderEqualityIndex: { min: "adalet", goodIsUp: true },
    pressFreedomIndex: { min: "adalet", goodIsUp: true },
    culturalConsumption: { min: "egitim", goodIsUp: true },
    sportingSuccess: { min: "saglik", goodIsUp: true }, // or youth?

    crimeRate: { min: "icisleri", goodIsUp: false },
    justiceEfficiency: { min: "adalet", goodIsUp: true },
    transparencyIndex: { min: "adalet", goodIsUp: true },
    socialTrust: { min: "icisleri", goodIsUp: true },
    civicParticipation: { min: "adalet", goodIsUp: true },
  };

  const newStats = { ...oldStats };
  // Move current stats 2% towards the target each month (very smooth, realistic)
  for (const key in targetStats) {
    const statKey = key as keyof GameStatistics;
    const target = targetStats[statKey];
    const current = newStats[statKey];
    const change = target - current;
    
    let rateMod = 1.0;
    const mapping = statMinistries[statKey];
    if (mapping) {
      const isImproving = mapping.goodIsUp ? change > 0 : change < 0;
      rateMod = getCompetenceRateMod(mapping.min, isImproving);
    }
    
    (newStats as any)[statKey] = current + change * 0.02 * rateMod;
  }

  return {
    statistics: newStats
  };
}
