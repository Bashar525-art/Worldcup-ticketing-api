import { Stadium } from "./Stadium";
import { Team } from "./Team";
import { MatchStage, MatchStatus } from "./MatchEnums";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";

@Entity()
export class Match {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Team, { eager: true })
    homeTeam!: Team;

    @ManyToOne(() => Team, { eager: true })
    awayTeam!: Team;

    @Column()
    awayScore: number;

    @Column()
    homeScore: number;

    @Column({ nullable: true })
    homeScoreExtraTime: number | null = null;

    @Column({ nullable: true })
    awayScoreExtraTime: number | null = null;

    @Column({ nullable: true })
    homeScoreShootOut: number | null = null;

    @Column({ nullable: true })
    awayScoreShootOut: number | null = null;

    @ManyToOne(() => Stadium, { eager: true })
    stadium!: Stadium;

    @Column({ type: "enum", enum: MatchStatus })
    status: MatchStatus;

    @Column({ type: "enum", enum: MatchStage })
    stage!: MatchStage;

    @Column()
    date!: Date;

    constructor(
        id: number,
        homeTeam: Team,
        awayTeam: Team,
        awayScore: number = 0,
        homeScore: number = 0,
        homeScoreExtraTime: number | null = null,
        awayScoreExtraTime: number | null = null,
        homeScoreShootOut: number | null = null,
        awayScoreShootOut: number | null = null,
        stadium: Stadium,
        status: MatchStatus,
        stage: MatchStage,
        date: Date
    ) {
        this.id = id;
        this.homeTeam = homeTeam;
        this.awayTeam = awayTeam;
        this.awayScore = awayScore;
        this.homeScore = homeScore;
        this.homeScoreExtraTime = homeScoreExtraTime;
        this.awayScoreExtraTime = awayScoreExtraTime;
        this.homeScoreShootOut = homeScoreShootOut;
        this.awayScoreShootOut = awayScoreShootOut;
        this.stadium = stadium;
        this.status = status;
        this.stage = stage;
        this.date = date;

        // Validation sécurisée pour TypeORM
        if (this.homeTeam && this.awayTeam) {
            if (this.id <= 0) {
                throw new Error("l'id doit être supérieur à 0");
            }
            if (this.homeTeam.name === this.awayTeam.name) {
                throw new Error("les équipes doivent être différentes");
            }
            if (this.homeScore < 0 || this.awayScore < 0) {
                throw new Error("le score doit être positif");
            }
        }
    }

    isDraw(): boolean {
        return this.homeScore === this.awayScore;
    }

    winner(): Team | null {
        if (this.homeScore > this.awayScore) {
            return this.homeTeam;
        }
        if (this.awayScore > this.homeScore) {
            return this.awayTeam;
        }
        return null;
    }
}