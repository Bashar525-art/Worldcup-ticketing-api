import { Hono } from "hono";
import { GetCountriesHandler } from "../handlers/countries/GetCountriesHandler";
import { GetCountryCitiesHandler } from "@infrastructure/handlers/countries/GetCountryCitiesHandler";
import { GetCountryByCodeHandler } from "@infrastructure/handlers/countries/GetCountryByCodeHandler";





const countriesRouter = new Hono();
// On lie la route "/" au handler des pays
countriesRouter.get("/:code/cities", (c) => new GetCountryCitiesHandler().handle(c));
countriesRouter.get("/", (c) => new GetCountriesHandler().handle(c));
countriesRouter.get("/:code", (c) => new GetCountryByCodeHandler().handle(c));
export default countriesRouter;