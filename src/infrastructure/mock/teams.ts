import { Team } from "@domain/entities/Team";

// On crée les instances d'équipes
export const teamFrance = new Team("France", "FRA");
export const teamUSA = new Team("USA", "USA");
export const teamMexico = new Team("Mexico", "MEX");
export const teamArgentina = new Team("Argentina", "ARG");
export const teamBrazil = new Team("Brazil", "BRA");  
export const teamSpain = new Team("Spain", "ESP");

// On les regroupe dans une liste exportée
export const allTeams = [teamFrance, teamUSA, teamMexico, teamArgentina,teamBrazil,teamSpain];