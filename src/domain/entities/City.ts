import { Country } from "./Country";
import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, ManyToOne } from "typeorm";


@Entity()
export class City{
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Country, {eager: true
     })
    country!: Country

    @Column()
    name!: string;

    constructor(
     country : Country,
     name : string,
    ){
    this.country = country;
    this.name = name;

        }
    }
