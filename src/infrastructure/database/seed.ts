import "reflect-metadata";
import { AppDataSource } from "./AppDataSource";
import { Country } from "../../domain/entities/Country";
import { City } from "../../domain/entities/City";
import { Stadium } from "../../domain/entities/Stadium";
import { Team } from "../../domain/entities/Team";
import { Match } from "../../domain/entities/Match";
import { allCountries } from "../mock/countries";
import { allCities } from "../mock/cities";
import { allStadiums } from "../mock/stadiums";
import { allTeams } from "../mock/teams";
import { allMatches } from "../mock/matchs";
import { Ticket } from "@domain/entities/Ticket";

/**
  Fonction pour vider la base de données
 */
async function clear(): Promise<void> {
    try {
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }

        const queryRunner = AppDataSource.createQueryRunner();
        await queryRunner.connect();
        
        // On désactive les clés étrangères pour pouvoir tout vider sans erreur
        await queryRunner.query("SET FOREIGN_KEY_CHECKS = 0;");

        
        const entities = [Ticket, Match, Stadium, Team, City, Country];
        
        for (const entity of entities) {
            const repository = AppDataSource.getRepository(entity);
            await repository.createQueryBuilder()
                .delete()
                .from(entity)
                .execute();
        }

        await queryRunner.query("SET FOREIGN_KEY_CHECKS = 1;");
        await queryRunner.release();

        console.log("Database cleared with success");
    } catch (error) {
        console.error("Can't clear database:", error);
    }
}

/**
  Fonction pour remplir la base de données
 */
async function seed(): Promise<void> {
    try {
        // Nettoyage
        await clear();

        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
        }

        const countryRepo = AppDataSource.getRepository(Country);
        const cityRepo = AppDataSource.getRepository(City);
        const teamRepo = AppDataSource.getRepository(Team);
        const stadiumRepo = AppDataSource.getRepository(Stadium);
        const matchRepo = AppDataSource.getRepository(Match);

        
        const savedCountries: Record<string, Country> = {};
        for (const c of allCountries) {
            const country = new Country(c.name as any, c.code as any);
            const saved = await countryRepo.save(country);
            savedCountries[saved.name] = saved;
        }
        console.log('Countries inserted');

        
        const savedCities: Record<string, City> = {};
        for (const ci of allCities) {
            const countryDb = savedCountries[ci.country.name];
            const city = new City(countryDb, ci.name);
            const saved = await cityRepo.save(city);
            savedCities[saved.name] = saved;
        }
        console.log('Cities inserted');

        
        const savedTeams: Record<string, Team> = {};
        for (const t of allTeams) {
            const team = new Team(t.name, t.fifacode);
            const saved = await teamRepo.save(team);
            savedTeams[saved.name] = saved;
        }
        console.log('Teams inserted');

        
        const savedStadiums: Record<string, Stadium> = {};
        for (const s of allStadiums) {
            const cityDb = savedCities[s.city.name];
            const countryDb = savedCountries[s.country.name];
            const stadium = new Stadium(s.name, cityDb, s.capacity, countryDb);
            const saved = await stadiumRepo.save(stadium);
            savedStadiums[saved.name] = saved;
        }
        console.log('Stadiums inserted');

        
        for (const m of allMatches) {
            const match = new Match(
                m.id,
                savedTeams[m.homeTeam.name],
                savedTeams[m.awayTeam.name],
                m.awayScore,
                m.homeScore,
                m.homeScoreExtraTime,
                m.awayScoreExtraTime,
                m.homeScoreShootOut,
                m.awayScoreShootOut,
                savedStadiums[m.stadium.name],
                m.status,
                m.stage,
                m.date
            );
            await matchRepo.save(match);
        }
        console.log('Matches inserted');

        // Fermeture de la connexion
        await AppDataSource.destroy();
        console.log("Database seeded with success !");

    } catch (error) {
        console.error("Erreur pendant le seed :");
        console.error(error);
        process.exit(1);
    }
}

// Lancement du script
seed();