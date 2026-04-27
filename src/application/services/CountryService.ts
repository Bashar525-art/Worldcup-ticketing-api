import { Country } from "@domain/entities/Country";
import { Repository } from "typeorm";
import { NotFoundError } from "@domain/errors/NotFoundError";

export class CountryService {
    private countryRepository: Repository<Country>;

    constructor(countryRepository: Repository<Country>) {
        this.countryRepository = countryRepository;
    }

    // si name est là, on cherche par nom, sinon on prend tout
    async findAll(name?: string): Promise<Country[]> {
        if (name) {
            return await this.countryRepository.find({ where: { name } });
        }
        return await this.countryRepository.find();
    }
    async findByCode(code: string): Promise<Country> {
    const country = await this.countryRepository.findOne({
        where: { code: code.toLowerCase() }
    });
    if (!country) {
        throw new NotFoundError(`Country "${code}" does not exist`);
    }
    return country;
}
}