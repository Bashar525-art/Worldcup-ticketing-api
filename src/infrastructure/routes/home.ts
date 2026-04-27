import { Hono } from "hono";
import { GetHealthHandler } from "@infrastructure/handlers/GetHealthHandler";
import { GetHomeHandler } from "@infrastructure/handlers/GetHomeHandler";

const homeRouter = new Hono();

homeRouter.get("/", (c)=> new GetHomeHandler().handle(c));
homeRouter.get("/health", (c) => new GetHealthHandler().handle(c));

export default homeRouter;