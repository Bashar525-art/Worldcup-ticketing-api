import { Repository } from "typeorm";
import { Ticket } from "@domain/entities/Ticket";
import { Match } from "@domain/entities/Match";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ConflictError } from "@domain/errors/ConflictError";


export class TicketService {
    private ticketRepository: Repository<Ticket>;
    private matchRepository: Repository<Match>;

    constructor(ticketRepository : Repository<Ticket>, matchRepository: Repository<Match>) {
        this.ticketRepository = ticketRepository;
        this.matchRepository = matchRepository;
    }

    async createTicket (matchId: number, ticketData: Partial<Ticket>): Promise<Ticket>{
        //on vérfie si le match existe
        const match = await this.matchRepository.findOneBy({ id: matchId});
        if (!match) {
            //si le match n'existe pas, on ne peut pas de billet
            throw new NotFoundError(`Match ${matchId} does not exist`);

        }

         //vérifier si le siège est déja réservé pour ce match
        const tickets = await this.ticketRepository.find({
        where: { seat: ticketData.seat },
        relations: ["match"]
        });
        const seatPris = tickets.find((t:any) => t.match.id === matchId);

         if (seatPris){
            throw new ConflictError(`Seat '${ticketData.seat}' is already taken for match ${matchId}`);
            }
         // on crée ticket
        const newTicket = this.ticketRepository.create({
            ...ticketData, match:match
        });
       

        //on sauvgarde en base de donnée
        return await this.ticketRepository.save(newTicket);

       
        }
    }
    
    
        

