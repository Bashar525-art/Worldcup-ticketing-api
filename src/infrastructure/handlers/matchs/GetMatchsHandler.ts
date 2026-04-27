import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { MatchService } from "@application/services/MatchService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { Team } from "@domain/entities/Team";
export class GetMatchsHandler {
    async handle(c: Context) {
        const matchRepository = AppDataSource.getRepository(Match);
        const teamRepository = AppDataSource.getRepository(Team); 
        const matchService = new MatchService(matchRepository, teamRepository);  
        const fifaCodeFilter = c.req.query("team[code]"); 
        const dateFilter = c.req.query("date");           
        const teamCode = c.req.query("teamCode");         
        const stage = c.req.query("stage");               

        
        if (dateFilter) {
            const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
            if (!dateRegex.test(dateFilter)) {
                throw new HTTPException(400, { message: "Invalid date format" });
            }
        }

        try {
            let matchs;
            let message = "All matchs";
            

            if (teamCode && stage) {
                matchs = await matchService.findByTeamCodeAndStage(teamCode, stage);
                message = `Matchs for team ${teamCode} at stage ${stage}`;
            } 
      
            else if (fifaCodeFilter) {
                matchs = await matchService.findByTeamCode(fifaCodeFilter);
                message = `Matchs filtered by team[code]: ${fifaCodeFilter}`;
            } 
   
            else if (dateFilter) {
                matchs = await matchService.findByDate(dateFilter);
                message = `Matchs filtered by date: ${dateFilter}`;
            } 
         
            else {
                matchs = await matchService.findAll();
                message = "All matchs";
            }

            return c.json({
                success: true,
                message: message,
                data: matchs
            }, 200);

        } catch (error) {
            if (error instanceof ValidationError) {
                throw new HTTPException(400, { message: error.message });
            }
            if (error instanceof NotFoundError) {
                throw new HTTPException(404, { message: error.message });
            }
            if (error instanceof ConflictError) {
                throw new HTTPException(409, { message: error.message });
            }
            throw new HTTPException(500, { message: "Erreur serveur" });
        }
    }
}