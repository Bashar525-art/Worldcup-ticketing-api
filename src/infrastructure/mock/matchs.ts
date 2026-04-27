import { Match } from "@domain/entities/Match";
import { MatchStatus, MatchStage } from "@domain/entities/MatchEnums";
import { teamMexico, teamUSA, teamFrance, teamArgentina } from "./teams";
import { stadiumMiami, stadiumMexico,stadiumMetLife } from "./stadiums";

// Match 1 Match d'ouverture
export const match1 = new Match(
    1,   
    teamMexico,              
    teamUSA,                  
    0,                       
    0,                       
    null,                   
    null,                     
    null,                     
    null,                     
    stadiumMiami,            
    MatchStatus.SCHEDULED,    
    MatchStage.GROUPE,         
    new Date("2026-06-11") 
);

//Match 2 Un autre match 
export const match2 = new Match(
    2,
    teamFrance,
    teamArgentina,
    3, 2,                     
    null, null, null, null,
    stadiumMexico ,
    MatchStatus.finished,
    MatchStage.FINAL,
    new Date("2026-07-19")
);
export const match3 = new Match(
    3,
    teamUSA,
    teamFrance,
    0, 0, null, null, null, null,
    stadiumMetLife, 
    MatchStatus.SCHEDULED,
    MatchStage.GROUPE,
    new Date("2026-06-15")
);

// On exporte la liste de tous les matchs
export const allMatches: Match[] = [match1, match2,match3];