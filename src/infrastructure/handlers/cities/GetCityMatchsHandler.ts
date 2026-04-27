import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { MatchService } from "@application/services/MatchService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { Team } from "@domain/entities/Team";

export class GetCityMatchsHandler {
    async handle(c: Context) {
        const cityName = c.req.param("name");

        // initialisation
       const matchRepository = AppDataSource.getRepository(Match);
       const teamRepository = AppDataSource.getRepository(Team); 
       const matchService = new MatchService(matchRepository, teamRepository);
       
        if (!cityName) {
                throw new HTTPException(400, { message: "City name is required" });
            }
        try {
            const matchs = await matchService.findByCity(cityName);

            return c.json({
                success: true,
                message: `Matchs in ${cityName}`,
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

            throw new HTTPException(500, { message: "Erreur interne" });
        }
    }
}