import { City } from "@domain/entities/City";
import { countryUSA, countryMexico, countryCanada } from "./countries";


export const cityMiami = new City(countryUSA, "Miami");
export const cityMexicoCity = new City(countryMexico,"Mexico City" );
export const cityToronto = new City(countryCanada,"Toronto" );
export const cityNewYork = new City(countryUSA, "New York");
export const allCities = [cityMiami, cityMexicoCity, cityToronto,cityNewYork];