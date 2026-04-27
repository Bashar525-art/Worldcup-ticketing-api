import { Context } from "hono";
import { Stadium } from "@domain/entities/Stadium";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { StadiumService } from "@application/services/StadiumService";
import { ValidationError } from "@domain/errors/ValidationError";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ConflictError } from "@domain/errors/ConflictError";


export class GetStadiumsHandler {
    async handle(c: Context) {
        const stadiumRepository = AppDataSource.getRepository(Stadium);
        const stadiumService = new StadiumService(stadiumRepository);
        const nameFilter = c.req.query("name");
        const cityNameFilter = c.req.query("city[name]");
        const countryCodeFilter = c.req.query("country[code]");
        const countryNameFilter = c.req.query("country[name]");

        try {
            let stadiums;
            let responseMessage = "All stadiums";

            
            if (cityNameFilter) {
                stadiums = await stadiumService.findByCityName(cityNameFilter);
                responseMessage = "Stadiums filtered by city[name]:"; 
            } 
            else if (countryCodeFilter) {
                stadiums = await stadiumService.findByCountryCode(countryCodeFilter);
                responseMessage = "Stadiums filtered by country[code]:"; 
            }
            else if  (countryNameFilter) {
                stadiums = await stadiumService.findByCountryName(countryNameFilter);
                responseMessage = "Stadiums filtered by country[name]";     
            }
            else {
                stadiums = await stadiumService.findAll(nameFilter);
                responseMessage = nameFilter ? `Stadiums filtered by name: ${nameFilter}` : "All stadiums";
            }

            return c.json({
                success: true,
                message: responseMessage,
                data: stadiums
            }, 200);

        } catch (error) {
            if (error instanceof ValidationError)
                throw new HTTPException(400, { message: error.message });
            if (error instanceof NotFoundError)
                throw new HTTPException(404, { message: error.message });
            if (error instanceof ConflictError)
                throw new HTTPException(409, { message: error.message });
            throw new HTTPException(500, { message: "Erreur interne au serveur" });
        }
    }
}