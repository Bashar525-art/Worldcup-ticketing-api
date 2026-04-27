import { Context } from "hono";
import { AppDataSource } from "@infrastructure/database/AppDataSource";

export class GetHealthHandler {
    async handle(c: Context) {
        
        const isDbConnected = AppDataSource.isInitialized;

        return c.json({
            success: isDbConnected,
            message: process.env.API_NAME || "World Cup Ticketing API",
            uptime: process.uptime(),
            environment: process.env.NODE_ENV || "dev",
            timestamp: new Date().toISOString()
        }, isDbConnected ? 200 : 500);
    }
}