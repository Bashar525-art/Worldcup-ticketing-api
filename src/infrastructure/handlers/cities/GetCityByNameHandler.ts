import { Context } from "hono";
import { City } from "@domain/entities/City";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { CityService } from "@application/services/CityService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetCityByNameHandler {
    async handle(c: Context) {
        const name = c.req.param("name");
        const cityRepository = AppDataSource.getRepository(City);
        const cityService = new CityService(cityRepository);
        if (!name) {
            throw new HTTPException(400, { message: "City name is required" });
        }
        try {
             const city = await cityService.findByName(name);

            return c.json({
                success: true,
                message : `City ${name}`,
                data: city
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