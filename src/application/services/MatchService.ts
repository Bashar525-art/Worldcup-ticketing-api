import { Repository } from "typeorm";
import { Match } from "@domain/entities/Match";
import { Team } from "@domain/entities/Team";
import { MatchStage, MatchStatus } from "@domain/entities/MatchEnums";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ValidationError } from "@domain/errors/ValidationError";
import { ILike } from "typeorm";

export class MatchService {
    private matchRepository: Repository<Match>;
    private teamRepository: Repository<Team>;
    
    
    constructor(matchRepository: Repository<Match>, teamRepository: Repository<Team>) {
        this.matchRepository = matchRepository;
        this.teamRepository = teamRepository;
    }

    async findAll(): Promise<Match[]> {
        return await this.matchRepository.find({
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
    }

    async findById(id: number): Promise<Match> {
        const match = await this.matchRepository.findOne({
            where: { id },
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
        if (!match) throw new NotFoundError(`Match ${id} does not exist`);
        return match;
    }

    async findByTeamCode(fifaCode: string): Promise<Match[]> {
    const code = fifaCode.toUpperCase();
    const all = await this.matchRepository.find({
        relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
    });

    const teamExists = all.some(m =>
        m.homeTeam.fifacode.toUpperCase() === code ||
        m.awayTeam.fifacode.toUpperCase() === code
    );

   

    return all.filter(m =>
        m.homeTeam.fifacode.toUpperCase() === code ||
        m.awayTeam.fifacode.toUpperCase() === code
    );
}

    async findByStage(stage: string): Promise<Match[]> {
        const stagesValides = Object.values(MatchStage);
        if (!stagesValides.includes(stage as MatchStage)) {
            throw new ValidationError(`Invalid stage: "${stage}"`);
        }
        return await this.matchRepository.find({
            where: { stage: stage as MatchStage },
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
    }

    async findByStatus(status: string): Promise<Match[]> {
        const statutValide = Object.values(MatchStatus);
        if (!statutValide.includes(status as MatchStatus)) {
            throw new ValidationError(`Invalid status: "${status}"`);
        }
        return await this.matchRepository.find({
            where: { status: status as MatchStatus },
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
    }

    async findByStadium(stadiumName: string): Promise<Match[]> {
        const all = await this.matchRepository.find({
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
        const stadiumExists = all.some(m => 
        m.stadium.name.toLowerCase() === stadiumName.toLowerCase()
    );
    
    if (!stadiumExists) {
        throw new NotFoundError(`Stadium "${stadiumName}" does not exist`);
    }
    
    return all.filter(m =>
        m.stadium.name.toLowerCase() === stadiumName.toLowerCase()
    );
}

   async findByCity(cityName: string): Promise<Match[]> {
    const all = await this.matchRepository.find({
        relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
    });

    const cityExists = all.some(m =>
        m.stadium.city.name.toLowerCase() === cityName.toLowerCase()
    );
    if (!cityExists) {
        throw new NotFoundError(`City "${cityName}" does not exist`);
    }
    return all.filter(m =>
        m.stadium.city.name.toLowerCase() === cityName.toLowerCase()
    );
}

    async findByDate(date: string): Promise<Match[]> {
        
        const all = await this.matchRepository.find({
            relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
        });
        return all.filter(m => m.date.toISOString().split("T")[0] === date);
    }
    
    async findByTeamCodeAndStage(fifaCode: string, stage: string): Promise<Match[]> {
    const stagesValides = Object.values(MatchStage);
    if (!stagesValides.includes(stage as MatchStage)) {
        throw new ValidationError(`Invalid stage: "${stage}"`);
    }
    const code = fifaCode.toUpperCase();
    const all = await this.matchRepository.find({
        relations: ["homeTeam", "awayTeam", "stadium", "stadium.city", "stadium.city.country"]
    });
    return all.filter(m =>
        (m.homeTeam.fifacode.toUpperCase() === code ||
        m.awayTeam.fifacode.toUpperCase() === code) &&
        m.stage === stage
    );
}
}