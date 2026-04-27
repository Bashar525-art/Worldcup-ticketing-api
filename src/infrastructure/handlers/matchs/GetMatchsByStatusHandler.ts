import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { MatchService } from "@application/services/MatchService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { Team } from "@domain/entities/Team";
export class GetMatchsByStatusHandler {
    async handle(c: Context) {
        const statutParam = c.req.param("status");
        if (!statutParam) {
        throw new HTTPException(400, { message: "status manquant" });
}
        const matchRepository = AppDataSource.getRepository(Match);
        const teamRepository = AppDataSource.getRepository(Team); 
        const matchService = new MatchService(matchRepository, teamRepository);
        try {
           
            const matchs = await matchService.findByStatus(statutParam);

            return c.json({
                success: true,
                message: `Matchs with status ${statutParam}`,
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