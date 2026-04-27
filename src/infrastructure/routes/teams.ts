import { Hono } from "hono";
// Import des deux handlers : un pour la liste, un pour l'unité
import { GetTeamsHandler } from "@infrastructure/handlers/teams/GetTeamsHandler";
import { GetTeamByFifaCodeHandler } from "@infrastructure/handlers/teams/GetTeamByFifaCodeHandle";
import { GetTeamMatchsByFifaCodeHandler } from "@infrastructure/handlers/teams/GetTeamMatchsByFifaCodeHandler";
import { GetTeamMatchsByStageHandler } from "@infrastructure/handlers/teams/GetTeamMatchsByStageHandler";

const teamsRouter = new Hono();


//Récupérer toutes les équipes
 
teamsRouter.get("/", (c) => new GetTeamsHandler().handle(c));
teamsRouter.get("/:fifaCode/matchs", (c) => new GetTeamMatchsByFifaCodeHandler().handle(c));
teamsRouter.get("/:fifaCode/matchs/:stage", (c) => new GetTeamMatchsByStageHandler().handle(c));
teamsRouter.get("/:fifaCode", (c) => new GetTeamByFifaCodeHandler().handle(c)); //Récupérer une équipe par son code FIFA


;

export default teamsRouter;