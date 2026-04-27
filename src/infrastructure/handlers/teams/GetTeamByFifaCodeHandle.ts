import { Context } from "hono";
import { Team } from "@domain/entities/Team";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { HTTPException } from "hono/http-exception";
import { TeamService } from "@application/services/TeamService";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { NotFoundError } from "@domain/errors/NotFoundError";


export class GetTeamByFifaCodeHandler {
  async handle(c: Context) {
    const fifaCode = c.req.param("fifaCode");
    const teamRepository = AppDataSource.getRepository(Team);
    const teamService = new TeamService(teamRepository);

    if (!fifaCode || fifaCode.length !== 3) {
    throw new HTTPException(400, { message: `Invalid FIFA code: "${fifaCode}"`});
}

    try {
      const team = await teamService.findByFifaCode(fifaCode);

      return c.json ({
        success: true,
        message: `Team ${fifaCode.toUpperCase()}`,
        data:{
        id: team.id,
        name: team.name,
        code: { value: team.fifacode } 
    }
      },200);

    } catch (error) {
       if (error instanceof ValidationError) {
        throw new HTTPException(400, { message: error.message });
       }
       if (error instanceof NotFoundError) {
        throw new HTTPException(404, { message: error.message });
    }
       if  (error instanceof ConflictError) { 
         throw new HTTPException(409, { message: error.message });
       }
      throw new HTTPException(500, { message: "Erreur interne" });
      }
  }
}