import { Context } from "hono";
import { City } from "@domain/entities/City";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { CityService } from "@application/services/CityService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetCitiesHandler {
    async handle(c: Context) {
      
        const cityRepository = AppDataSource.getRepository(City);
        const cityService = new CityService(cityRepository);

        // On récupère le paramètre "name" de l'URL
        const nameFilter = c.req.query("name");

        try {
           
            const cities = await cityService.findAll(nameFilter);

            return c.json({
                success: true,
                message: nameFilter ? `Cities filtered by name: ${nameFilter}` : "All cities",
                data: cities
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

            
            throw new HTTPException(500, { message: "Erreur interne au serveur" });
        }
    }
}   