import { DataSource } from "typeorm";
import { City } from "@domain/entities/City";
import { Country } from "@domain/entities/Country";
import { Customer } from "@domain/entities/Customer";
import { Match } from "@domain/entities/Match";
import { Stadium } from "@domain/entities/Stadium";
import { Team } from "@domain/entities/Team";
import { Ticket } from "@domain/entities/Ticket";
import "reflect-metadata";

export const AppDataSource = new DataSource({
    type: "mariadb",
    host: process.env.DB_HOST,
    port:  Number(process.env.DB_PORT),
    username: "root",
    password: "123345",
    database: process.env.DB_NAME,
    synchronize: true,
    logging: false,
    entities: [City, Customer, Country,Match,Stadium,Team,Ticket]

}

)