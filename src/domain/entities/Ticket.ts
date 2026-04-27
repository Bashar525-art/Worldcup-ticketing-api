import { Match } from "./Match";
import { Customer } from "./Customer";
import { Entity, PrimaryGeneratedColumn,Column,ManyToOne} from "typeorm";


@Entity()
export class Ticket {
     @PrimaryGeneratedColumn()
     id!: number;

     @ManyToOne(()=> Match, {eager : true, nullable: false})
      match! : Match;

     @Column({ type: "varchar", length: 50})
     seat! : string;

     @Column ({type: "varchar", length: 100})
     firstname! : string;
    
     @Column({ type: "varchar", length: 100 })
     lastname!: string;

     @Column({ type: "varchar", length: 150 })
     email!: string;

constructor(match: Match, seat: string, customer: Customer) {
    if (!match || !seat || !customer) return;

        if (seat === "") {
            throw new Error("le seat ne doit pas etre vide");
        }
    this.match = match;
    this.seat = seat;
    this.firstname = customer.firstname;
    this.lastname = customer.lastname;
    this.email = customer.email;

   
    if (seat === "") {
      throw new Error("le seat ne doit pas etre vide");
    }
  }
}