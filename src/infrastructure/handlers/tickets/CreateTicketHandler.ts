import { Context } from "hono";
import { CreateTicketSchema } from "./CreateTicketSchema";
import { HTTPException } from "hono/http-exception";
import { Match } from "@domain/entities/Match";
import { Ticket } from "@domain/entities/Ticket";
import { AppDataSource } from "@infrastructure/database/AppDataSource";
import { TicketService } from "@application/services/TicketService";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ConflictError } from "@domain/errors/ConflictError";
import { ValidationError } from "@domain/errors/ValidationError";

export class CreateTicketHandler {
    async handle(c: Context) {
        // Lecture du body de la requête
        const body = await c.req.json();
        const resultat = CreateTicketSchema.safeParse(body);

        // Si la validation échoue, on retourne une erreur 400
        if (!resultat.success) {
            throw new HTTPException(400, { message: "Can't create ticket (wrong or missing values)" });
        }

        const { matchId, seat, customer } = resultat.data;

        const ticketRepository = AppDataSource.getRepository(Ticket);
        const matchRepository = AppDataSource.getRepository(Match);

        //Injection des repositories dans le service
        const ticketService = new TicketService(ticketRepository, matchRepository);

        try {
            const ticket = await ticketService.createTicket(matchId, {
                seat,
                firstname: customer.firstname,
                lastname: customer.lastname,
                email: customer.email,
            });

            // Retourner la réponse avec le code 201 
            return c.json({
                success: true,
                message: "Ticket created",
               
                data: ticket 
            }, 201);

        } catch (error) {
            //Gestion des erreurs métier
            if (error instanceof ValidationError)
                throw new HTTPException(400, { message: error.message });

            if (error instanceof NotFoundError)
                throw new HTTPException(404, { message: error.message });

            if (error instanceof ConflictError)
                throw new HTTPException(409, { message: error.message });

            // Erreur inconnue donc 500 Internal Server Error
            throw new HTTPException(500, { message: "Erreur interne" });
        }
    }
}