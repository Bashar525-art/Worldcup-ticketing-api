import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { MatchService } from "@application/services/MatchService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { Team } from "@domain/entities/Team";
export class GetMatchByIdHandler {
    async handle(c: Context) {
        // On récupère l'id depuis l'URL et on convertit en nombre
        const id = Number(c.req.param('id'));

        const matchRepository = AppDataSource.getRepository(Match);
        const teamRepository = AppDataSource.getRepository(Team); 
        const matchService = new MatchService(matchRepository, teamRepository);

        try {
            
            const match = await matchService.findById(id);

            return c.json({
                success: true,
                message: `Match ${id}`,
                data: match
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