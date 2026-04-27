import { Stadium } from "@domain/entities/Stadium";
import { cityMexicoCity, cityMiami, cityToronto, cityNewYork } from "./cities"; // Ajoute cityNewYork ici
import { countryCanada, countryMexico, countryUSA } from "./countries";

export const stadiumMiami = new Stadium("Hard Rock Stadium", cityMiami, 65000, countryUSA);
export const stadiumMexico = new Stadium("Estadio Azteca", cityMexicoCity, 72766, countryMexico);
export const stadiumCanada = new Stadium("BMO Field", cityToronto, 45000, countryCanada);
export const stadiumMetLife = new Stadium("MetLife Stadium", cityNewYork, 82500, countryUSA);
export const allStadiums = [stadiumMiami, stadiumMexico, stadiumCanada, stadiumMetLife];