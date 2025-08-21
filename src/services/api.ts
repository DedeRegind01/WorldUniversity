import axios from 'axios';
import type { Country } from '../types/country';

const api = axios.create({
  timeout: 10000,
});

const ALL_COUNTRIES_FIELDS = 'fields=name,flags,capital,population,area,region,subregion,currencies,languages,independent,unMember,cca3';
const COUNTRY_DETAIL_FIELDS = 'fields=name,flags,capital,population,area,region,subregion,currencies,languages,independent,unMember,maps,cca3,cca2,ccn3,cioc,status,idd,tld,altSpellings,latlng,landlocked,borders,demonyms,gini,fifa,car,timezones,continents,coatOfArms,startOfWeek,capitalInfo,postalCode';

export const getAllCountries = async (): Promise<Country[]> => {
  try {
    const response = await api.get(`https://restcountries.com/v3.1/all?${ALL_COUNTRIES_FIELDS}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching all countries:', error);
    
    try {
      console.log('Trying fallback method using region endpoints...');
      const regions = ['africa', 'americas', 'asia', 'europe', 'oceania'];
      const allCountries: Country[] = [];
      
      for (const region of regions) {
        const response = await api.get(`https://restcountries.com/v3.1/region/${region}`);
        allCountries.push(...response.data);
      }
      
      return allCountries;
    } catch (fallbackError) {
      console.error('Fallback method also failed:', fallbackError);
      throw new Error('Failed to fetch countries. Please check your internet connection and try again.');
    }
  }
};

export const getCountryByName = async (name: string): Promise<Country[]> => {
  try {
    const response = await api.get(`https://restcountries.com/v3.1/name/${name}?${COUNTRY_DETAIL_FIELDS}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching country by name:', error);
    throw new Error(`Failed to fetch details for ${name}. Please try again later.`);
  }
};

export const getCountriesByRegion = async (region: string): Promise<Country[]> => {
  try {
    const response = await api.get(`https://restcountries.com/v3.1/region/${region}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching countries by region:', error);
    throw error;
  }
};

export const getCountriesByLanguage = async (language: string): Promise<Country[]> => {
  try {
    const response = await api.get(`https://restcountries.com/v3.1/lang/${language}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching countries by language:', error);
    throw error;
  }
};

export const getIndependentCountries = async (status: boolean): Promise<Country[]> => {
  try {
    const response = await api.get(`https://restcountries.com/v3.1/independent?status=${status}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching independent countries:', error);
    throw error;
  }
};