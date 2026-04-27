import { Context } from "hono";
import { Team } from "@domain/entities/Team";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { HTTPException } from "hono/http-exception";
import { TeamService } from "@application/services/TeamService";
import { ValidationError } from "@domain/errors/ValidationError";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetTeamsHandler {
  async handle(c: Context) {
    const teamRepository = AppDataSource.getRepository(Team);
    const teamService = new TeamService(teamRepository);
    
    //Récupération des paramètres de requête
    const nameFilter = c.req.query("name");
    const sortParam = c.req.query("sort");

    try {
      
      const teams = await teamService.findAllSorted(nameFilter, sortParam); 
      const responseMessage =nameFilter ? `Teams filtered by name: ${nameFilter}` : "All teams";

      return c.json({
        success: true,
        message: responseMessage,
        data: teams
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