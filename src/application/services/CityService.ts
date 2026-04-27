import { City } from "@domain/entities/City";
import { ILike, type Repository } from "typeorm";
import { NotFoundError } from "@domain/errors/NotFoundError";

export class CityService {
    private cityRepository: Repository<City>;

    constructor(cityRepository: Repository<City>) {
        this.cityRepository = cityRepository;
    }

    
    async findByName(name: string): Promise<City> {
        const city = await this.cityRepository.findOne({
            where: { name: ILike(name) }
        });
        
        if (!city) {
            throw new NotFoundError(`City "${name}" does not exist`);
        }
        return city;
    }

    
    async findAll(name?: string): Promise<City[]> {
        if (name) {
            return await this.cityRepository.find({ 
                where: { name: ILike(`%${name}%`) },
                relations: ["country"] 
            });
        }
        return await this.cityRepository.find({ relations: ["country"] });
    }

    
    async findByCountryCode(code: string): Promise<City[]> {
    const all = await this.cityRepository.find({
        relations: ["country"]
    });
    
    const cities = all.filter(c => 
        c.country.code.toLowerCase() === code.toLowerCase()
    );

    if (cities.length === 0) {
        throw new NotFoundError(`No cities found for country code ${code}`);
    }

    return cities;
}}