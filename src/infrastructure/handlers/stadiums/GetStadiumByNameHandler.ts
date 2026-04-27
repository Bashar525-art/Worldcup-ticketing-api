import { Context } from "hono";
import { Stadium } from "@domain/entities/Stadium";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { HTTPException } from "hono/http-exception";
import { StadiumService } from "@application/services/StadiumService";
import { ValidationError } from "@domain/errors/ValidationError";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetStadiumByNameHandler {
    async handle(c: Context) {
        const name = c.req.param("name");
        const stadiumRepository = AppDataSource.getRepository(Stadium);
        const stadiumService = new StadiumService(stadiumRepository);
        if (!name) {
        throw new HTTPException(400, { message: "status manquant" });
}
        try{
            const staddium = await stadiumService.findByName(name);
            return c.json({
                success: true,
                message: `Stadium ${name}`,
                data: staddium
            },200);
        }
            catch(error) {
                if (error instanceof ValidationError) {
                    throw new HTTPException(400, {message: error.message});
                }
                if ( error instanceof NotFoundError) {
                    throw new HTTPException(404, {message:error.message});
                }
                if (error instanceof ConflictError) {
                    throw new HTTPException(409, { message: error.message });
                 }
                throw new HTTPException(500, { message: "Erreur interne" });
                }
            }
        

        
}
