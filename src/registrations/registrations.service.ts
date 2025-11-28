import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Registrations } from './registrations.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateRegistrationsDTO } from './dto/create-registrations.dto';
import { Events } from 'src/events/events.entity';
import { EventsService } from 'src/events/events.service';

@Injectable()
export class RegistrationsService {
  constructor(
    @InjectRepository(Registrations)
    private regRepository: Repository<Registrations>,
    @InjectRepository(Events)
    private eventRepository: Repository<Events>,
    private eventsService: EventsService,
  ) {}

  async register(
    id: string,
    createRegistrationsDTO: CreateRegistrationsDTO,
  ): Promise<Registrations> {
    const event = await this.eventsService.getSingleEvent(id);
    if (!event) {
      throw new NotFoundException('Event Not Found');
    }
    console.log(event.registrations?.length);
    console.log(event);

    const existingUser = await this.regRepository.findOne({
      where: { userId: createRegistrationsDTO.userId, event: { id: event.id } },
    });
    console.log(existingUser);

    const count = event.registrations ? event.registrations.length : 0;
    console.log(count);

    if (count >= event.capacity)
      throw new ConflictException('Event capacity exceeded');
    if (existingUser)
      throw new ConflictException('User already registered for this event');
    const newRegEvent = this.regRepository.create({
      userId: createRegistrationsDTO.userId,
      event,
    });
    console.log(newRegEvent);
    return await this.regRepository.save(newRegEvent);
  }

  async getAllRegisterations(id: string): Promise<Registrations[]> {
    const event = await this.eventRepository.findOneBy({ id });
    if (!event) {
      throw new NotFoundException('Event Not Found!');
    }
    return await this.regRepository.find({ where: { id: event.id } });
  }
}
