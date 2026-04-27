import { Country } from "@domain/entities/Country";

export const countryUSA = new Country("USA", "us");
export const countryMexico = new Country("Mexico", "mx");
export const countryCanada = new Country("Canada", "ca");

export const allCountries = [countryUSA, countryMexico, countryCanada];