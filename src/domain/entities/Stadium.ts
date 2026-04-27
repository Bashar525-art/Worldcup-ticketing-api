import { City } from "./City";
import { Country } from "./Country";
import { Entity, PrimaryGeneratedColumn,Column,ManyToMany,ManyToOne } from "typeorm";


@Entity()
export class Stadium{
@PrimaryGeneratedColumn()
id!: number;

@Column()
name !: string;
@ManyToOne(()=> City, {eager : true})
city! : City;
@Column ()
capacity! : number;

@ManyToOne(()=> Country, {eager : true})
country!: Country;




constructor(
   name : string,
   city : City,
   capacity : number,
   country : Country
){
this.name = name;
this.city = city;
this.capacity = capacity;
this.country = country;

if (this.capacity< 0){
    throw new Error ("la capcité de etre superieur a 0");
    
}

}

}
