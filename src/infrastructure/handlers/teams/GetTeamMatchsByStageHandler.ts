import { Context } from "hono";
import { Match } from "@domain/entities/Match";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { HTTPException } from "hono/http-exception";
import { MatchService } from "@application/services/MatchService";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { Team } from "@domain/entities/Team";
export class GetTeamMatchsByStageHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param("fifaCode");
    const stageParam = c.req.param("stage");
    const matchRepository = AppDataSource.getRepository(Match);
    const teamRepository = AppDataSource.getRepository(Team);
    
   const matchService = new MatchService(matchRepository, teamRepository);
    if (!fifaCode) {
        throw new HTTPException(400, { message: `Invalid FIFA code: "${fifaCode}"` });
}
    if (!stageParam) {
        throw new HTTPException(400, { message: `Invalid stage: "${stageParam}"` });
}
    if (fifaCode.length !== 3)
      throw new HTTPException(400, { message: `Invalid FIFA code: "${fifaCode}"` });

    try {

      const matchs = await matchService.findByTeamCodeAndStage(fifaCode, stageParam);

      return c.json ({
        success: true,
        message: `Matchs for team ${fifaCode} at stage ${stageParam}`,
        data: matchs
      },200);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw new HTTPException (400, { message: error.message });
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

