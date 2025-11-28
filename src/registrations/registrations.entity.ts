import { Events } from 'src/events/events.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Registrations {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
  })
  userId: string;

  @ManyToOne(() => Events, (events) => events.registrations, {
    onDelete: 'CASCADE',
    cascade: ['insert'],
  })
  event: Events;

  @CreateDateColumn()
  registrationDate: Date;
}
