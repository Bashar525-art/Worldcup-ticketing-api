import { Stadium } from "@domain/entities/Stadium";
import { ILike, Repository } from "typeorm";
import { NotFoundError } from "@domain/errors/NotFoundError";

export class StadiumService {
    private stadiumRepository: Repository<Stadium>;

    constructor(stadiumRepository: Repository<Stadium>) {
        this.stadiumRepository = stadiumRepository;
    }

    async findAll(name?: string): Promise<Stadium[]> {
        if (name) {
            return await this.stadiumRepository.find({
                where: { name: ILike(`%${name}%`) },
                relations: ["city", "city.country"]
            });
        }
        return await this.stadiumRepository.find({
            relations: ["city", "city.country"]
        });
    }

    async findByName(name: string): Promise<Stadium> {
        const stadium = await this.stadiumRepository.findOne({
            where: { name: ILike(name) },
            relations: ["city", "city.country"]
        });
        if (!stadium) {
            throw new NotFoundError(`Stadium "${name}" does not exist`);
        }
        return stadium;
    }
    async findByCityName(cityName: string): Promise<Stadium[]> {
    const all = await this.stadiumRepository.find({
        relations: ["city", "city.country"]
    });
    return all.filter(s => 
        s.city.name.toLowerCase() === cityName.toLowerCase()
    );
}
    async findByCountryCode(countryCode: string): Promise<Stadium[]> {
        const all = await this.stadiumRepository.find({
            relations: ["city", "city.country"]
        });
        
        // On filtre par le code FIFA du pays
        return all.filter(s => 
            s.city.country.code.toLowerCase() === countryCode.toLowerCase()
        );
    }
    async findByCountryName(countryName: string): Promise<Stadium[]> {
        const all = await this.stadiumRepository.find({
            relations: ["city", "city.country"]
        });
        return all.filter(s => 
            s.city.country.name.toLowerCase() === countryName.toLowerCase()
        );
    }
}