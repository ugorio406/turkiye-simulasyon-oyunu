import React from 'react';

export const getFlagUrl = (countryId: string) => {
  const isoMap: Record<string, string> = {
    greece: "gr",
    bulgaria: "bg",
    georgia: "ge",
    armenia: "am",
    azerbaijan: "az",
    iran: "ir",
    iraq: "iq",
    syria: "sy",
    palestine: "ps",
    israel: "il",
    usa: "us",
    china: "cn",
    russia: "ru",
    germany: "de",
    uk: "gb",
    france: "fr",
    italy: "it",
    japan: "jp",
    south_korea: "kr",
    india: "in",
    brazil: "br",
    mexico: "mx",
    indonesia: "id",
    saudi_arabia: "sa",
    uae: "ae",
    qatar: "qa",
    egypt: "eg",
    south_africa: "za",
    netherlands: "nl",
    belgium: "be",
    pakistan: "pk",
    eu: "eu",
  };
  
  const iso = isoMap[countryId];
  if (iso) {
    return `https://flagcdn.com/w80/${iso}.png`;
  }
  return null;
};

export const renderFlag = (countryId: string | undefined, flagEmoji: string | undefined, className = "w-8 h-6") => {
  if (!countryId) return <span>{flagEmoji || '🏳️'}</span>;
  if (countryId === 'un') return <span className="font-bold text-sm tracking-wide text-blue-400 leading-none">BM</span>;
  const url = getFlagUrl(countryId);
  if (url) {
    return <img src={url} alt={`${countryId} flag`} className={`object-cover rounded-sm shadow-sm inline-block ${className}`} />;
  }
  return <span className="leading-none">{flagEmoji}</span>;
};
