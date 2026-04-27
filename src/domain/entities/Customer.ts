import { Entity, PrimaryGeneratedColumn,Column } from "typeorm";


@Entity()
export class Customer{

    @PrimaryGeneratedColumn()
    id! : number

    @Column()
    firstname : string


    @Column()
    lastname : string


    @Column()
    email : string
    constructor(
        firstname : string,
        lastname : string,
        email : string,

    ){
        this.firstname = firstname
        this.lastname = lastname
        this.email=email
    }
}