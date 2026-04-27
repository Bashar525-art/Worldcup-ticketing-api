import { Context } from "hono";
import { City } from "@domain/entities/City";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { CityService } from "@application/services/CityService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";
import { CountryService } from "@application/services/CountryService";
import { Country } from "@domain/entities/Country";
export class GetCountryCitiesHandler {
    async handle(c: Context) {
        // On récupère le code
        

        // Initialisation
        const cityRepository = AppDataSource.getRepository(City);
        const cityService = new CityService(cityRepository);
        const countryRepository = AppDataSource.getRepository(Country);
        const countryService = new CountryService(countryRepository);
        const code = c.req.param("code");
        if (!code) {
         throw new HTTPException(400, { message: "code manquant" });
}       
        try {
        const country = await countryService.findByCode(code);
        const cities = await cityService.findByCountryCode(code);

           return c.json({
               success: true,
               message: `Cities in ${country.name}`,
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

            throw new HTTPException(500, { message: "Erreur interne" });
        }
    }
}