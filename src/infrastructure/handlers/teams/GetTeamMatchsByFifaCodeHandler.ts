import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { Team } from "@domain/entities/Team";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { HTTPException } from "hono/http-exception";
import { MatchService } from "@application/services/MatchService";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetTeamMatchsByFifaCodeHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param("fifaCode");

    if (!fifaCode || fifaCode.length !== 3) {
      throw new HTTPException(400, { message: `Invalid FIFA code: "${fifaCode}"` });
    }

    const matchRepository = AppDataSource.getRepository(Match);
    const teamRepository = AppDataSource.getRepository(Team);
    const matchService = new MatchService(matchRepository, teamRepository);

    try {
      
      const team = await teamRepository.findOneBy({ 
        fifacode: fifaCode.toUpperCase() 
      });
      
      if (!team) {
        throw new NotFoundError(`Team "${fifaCode.toUpperCase()}" does not exist`);
      }

      const matchs = await matchService.findByTeamCode(fifaCode);
      return c.json({
        success: true,
        message: `Matchs for team ${fifaCode}`,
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