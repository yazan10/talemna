import React, { useState, useEffect } from 'react';
import { COUNTRIES_DATA, CountryLocation } from '../data/locationsData';
import { MapPin, Building2, Home } from 'lucide-react';

interface LocationSelectorProps {
  country: string;
  city?: string;
  villageOrArea?: string;
  onChangeCountry?: (country: string) => void;
  onChangeCity?: (city: string) => void;
  onChangeVillageOrArea?: (village: string) => void;
  onCountryChange?: (country: string) => void;
  onCityChange?: (city: string) => void;
  onVillageChange?: (village: string) => void;
  required?: boolean;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({
  country,
  city = '',
  villageOrArea = '',
  onChangeCountry,
  onChangeCity,
  onChangeVillageOrArea,
  onCountryChange,
  onCityChange,
  onVillageChange,
}) => {
  // Safe resolved callbacks supporting both prop naming patterns
  const handleCountryProp = onChangeCountry || onCountryChange || (() => {});
  const handleCityProp = onChangeCity || onCityChange || (() => {});
  const handleVillageProp = onChangeVillageOrArea || onVillageChange || (() => {});

  // Find current country data
  const currentCountryObj = COUNTRIES_DATA.find((c) => c.name === country) || COUNTRIES_DATA[0];
  
  // Available cities in selected country
  const availableCities = currentCountryObj.cities;

  // Selected city object
  const currentCityObj = availableCities.find((c) => c.name === city) || availableCities[0];

  // Available villages / sub-areas in selected city
  const availableVillages = currentCityObj ? currentCityObj.villagesOrAreas : [];

  // When country changes, ensure default city and village are set if current is not in list
  const handleCountryChange = (newCountryName: string) => {
    handleCountryProp(newCountryName);
    const newCountry = COUNTRIES_DATA.find((c) => c.name === newCountryName) || COUNTRIES_DATA[0];
    if (newCountry && newCountry.cities.length > 0) {
      const firstCity = newCountry.cities[0];
      handleCityProp(firstCity.name);
      if (firstCity.villagesOrAreas.length > 0) {
        handleVillageProp(firstCity.villagesOrAreas[0]);
      } else {
        handleVillageProp('');
      }
    }
  };

  const handleCityChange = (newCityName: string) => {
    handleCityProp(newCityName);
    const selectedCity = availableCities.find((c) => c.name === newCityName);
    if (selectedCity && selectedCity.villagesOrAreas.length > 0) {
      handleVillageProp(selectedCity.villagesOrAreas[0]);
    } else {
      handleVillageProp('');
    }
  };

  return (
    <div className="space-y-3">
      {/* 3-level Cascading Select: Country -> City -> Village / Town */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        
        {/* Level 1: Country */}
        <div>
          <label className="block text-[11px] font-bold text-[#555555] mb-1 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#0066cc]" />
            <span>الدولة</span>
          </label>
          <div className="relative">
            <select
              value={country}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold appearance-none cursor-pointer transition-colors"
            >
              {COUNTRIES_DATA.map((c) => (
                <option key={c.code} value={c.name}>
                  {c.flag} {c.name} ({c.dialCode})
                </option>
              ))}
            </select>
            <span className="absolute left-3 top-3 text-[10px] text-[#7a7a7a] pointer-events-none">▼</span>
          </div>
        </div>

        {/* Level 2: City / Governorate */}
        <div>
          <label className="block text-[11px] font-bold text-[#555555] mb-1 flex items-center gap-1">
            <Building2 className="w-3 h-3 text-[#0066cc]" />
            <span>المدينة / المحافظة</span>
          </label>
          <div className="relative">
            <select
              value={city || (availableCities[0]?.name || '')}
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold appearance-none cursor-pointer transition-colors"
            >
              {availableCities.map((ct) => (
                <option key={ct.name} value={ct.name}>
                  📍 {ct.name}
                </option>
              ))}
            </select>
            <span className="absolute left-3 top-3 text-[10px] text-[#7a7a7a] pointer-events-none">▼</span>
          </div>
        </div>

        {/* Level 3: Village / Suburb / Town */}
        <div>
          <label className="block text-[11px] font-bold text-[#555555] mb-1 flex items-center gap-1">
            <Home className="w-3 h-3 text-[#0066cc]" />
            <span>البلدة / القرية / الحي</span>
          </label>
          <div className="relative">
            {availableVillages.length > 0 ? (
              <select
                value={villageOrArea || (availableVillages[0] || '')}
                onChange={(e) => handleVillageProp(e.target.value)}
                className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3 py-2.5 text-[13px] text-[#1d1d1f] focus:outline-none focus:border-[#0066cc] font-bold appearance-none cursor-pointer transition-colors"
              >
                {availableVillages.map((v) => (
                  <option key={v} value={v}>
                    🏡 {v}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                placeholder="اسم الحي أو القرية"
                value={villageOrArea}
                onChange={(e) => handleVillageProp(e.target.value)}
                className="w-full bg-[#fafafc] border border-[#d2d2d7] rounded-[12px] px-3 py-2 text-[13px] text-[#1d1d1f] placeholder:text-[#999999] focus:outline-none focus:border-[#0066cc] font-bold"
              />
            )}
            {availableVillages.length > 0 && (
              <span className="absolute left-3 top-3 text-[10px] text-[#7a7a7a] pointer-events-none">▼</span>
            )}
          </div>
        </div>

      </div>

      {/* Selected location summary badge */}
      <div className="bg-[#f0f7ff] border border-[#bae0ff] text-[#0066cc] px-3 py-1.5 rounded-[10px] text-[11px] font-bold flex items-center gap-1.5">
        <MapPin className="w-3 h-3 shrink-0" />
        <span>العنوان المحدد للتفعيل والتسليم: </span>
        <span className="text-[#1d1d1f]">
          {country} - {city || availableCities[0]?.name} - {villageOrArea || (availableVillages[0] || '')}
        </span>
      </div>
    </div>
  );
};
