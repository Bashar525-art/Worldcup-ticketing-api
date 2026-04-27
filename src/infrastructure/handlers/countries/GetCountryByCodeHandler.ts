import { Context } from "hono";
import { Country } from "@domain/entities/Country";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { CountryService } from "@application/services/CountryService";
import { HTTPException } from "hono/http-exception";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ConflictError } from "@domain/errors/ConflictError";

export class GetCountryByCodeHandler {
    async handle(c: Context) {
        const code = c.req.param("code");

        if (!code) {
            throw new HTTPException(400, { message: "code manquant" });
        }

        const countryRepository = AppDataSource.getRepository(Country);
        const countryService = new CountryService(countryRepository);

        try {
            const country = await countryService.findByCode(code);

            return c.json({
                success: true,
                message: `Country ${country.name}`,
                data: country
            }, 200);

        } catch (error) {
            if (error instanceof ValidationError)
                throw new HTTPException(400, { message: error.message });
            if (error instanceof NotFoundError)
                throw new HTTPException(404, { message: error.message });
            if (error instanceof ConflictError)
                throw new HTTPException(409, { message: error.message });
            throw new HTTPException(500, { message: "Erreur interne" });
        }
    }
}