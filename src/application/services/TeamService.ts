import { Team } from "@domain/entities/Team";
import { NotFoundError } from "@domain/errors/NotFoundError";
import { ILike, Repository } from "typeorm";
import { ValidationError } from "@domain/errors/ValidationError";

export class TeamService {
    private teamRepository: Repository <Team>;

    constructor(teamRepository: Repository <Team>){
        this.teamRepository= teamRepository;
        
    }

    async findAll(name?: string): Promise<Team[]> {
        if(name) {
            return await this.teamRepository.find({
                where: { name: ILike(`%${name}%`)},
                
            });
        }
        return await this.teamRepository.find({
          
        });
    }
    async findByName(name: string): Promise<Team> {
        const team = await this.teamRepository.findOne({
            where: { name: ILike(name) },
            
        });
        if(!team) {
            throw new NotFoundError(`Team "${name}" does not exist`);
        }
        return team;
    }
    async findByFifaCode(fifaCode: string): Promise<Team> {
    const team = await this.teamRepository.findOne({
        where: { fifacode: ILike(fifaCode) }
    });
    if (!team) {
        throw new NotFoundError(`Team "${fifaCode}" does not exist`);
    }
    return team;
}
    async findAllSorted(name?: string, sort?: string): Promise<Team[]> {
    if (sort && sort !== "name" && sort !== "-name") {
        throw new ValidationError("valeur de tri interdite");
    }
    
    const order = sort === "-name" ? "DESC" : "ASC";
    
    return await this.teamRepository.find({
        where: name ? { name: ILike(`%${name}%`) } : {},
        order: { name: order }
    });
}
}