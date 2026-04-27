import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";


@Entity()
export class Country {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name: string

    @Column()
    code : string


    
constructor(
      name: "USA" | "Mexico" | "Canada",
      code: "us" | "mx" | "ca",
) {
      this.name = name;
      this.code = code;
   if (name && code)
{     const isValide = 
        (this.name === "USA" && this.code === "us") ||
        (this.name === "Mexico" && this.code === "mx") ||
        (this.name === "Canada" && this.code === "ca");

    if (!isValide) {
        throw new Error("invalide");
    }
}
}}