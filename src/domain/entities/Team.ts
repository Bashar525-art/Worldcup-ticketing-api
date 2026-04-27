import { Entity, PrimaryGeneratedColumn,Column} from "typeorm";
@Entity()
export class Team{

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;
    @Column()
    fifacode !: string;
    get code() {
        return { value: this.fifacode };
    }
    constructor(
       name: string,
       fifacode : string,
    ){
        this.name = name;
        this.fifacode = fifacode;
    }
}