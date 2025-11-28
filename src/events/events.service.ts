import {
  ConflictException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Events } from './events.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateEventsDTO } from './dto/create-events.dto';
import { UpdateEventsDto } from './dto/update-events.dto';
import { IPaginationOptions, paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Events)
    private eventsRepository: Repository<Events>,
  ) {}

  async CreateEvent(createEventsDTO: CreateEventsDTO): Promise<Events> {
    const date = new Date(createEventsDTO.date);
    console.log(date);
    if (date <= new Date()) {
      //   throw new HttpException('Event must be in future', HttpStatus.CONFLICT, {
      //     cause: 'Conflict',
      //   });
      throw new ConflictException('Event must be in the future');
    }
    const newEvent = this.eventsRepository.create({ ...createEventsDTO, date });
    return await this.eventsRepository.save(newEvent);
  }

  async getAllEvents(options: IPaginationOptions) {
    const queryBuilder = this.eventsRepository.createQueryBuilder('e');
    queryBuilder.orderBy('e.date', 'ASC');
    // return await paginate<Events>(this.eventsRepository, options);
    return await paginate<Events>(queryBuilder, options);
  }

  async getSingleEvent(id: string): Promise<Events> {
    const event = await this.eventsRepository.findOneBy({ id });
    // console.log(event);
    if (!event) {
      throw new NotFoundException('Event not found!');
    }
    return event;
  }

  async updateEvent(
    id: string,
    updateEventsDto: UpdateEventsDto,
  ): Promise<Events> {
    const event = await this.eventsRepository.findOneBy({ id });
    if (!event) {
      throw new NotFoundException('Event Not Found!');
    }

    if (updateEventsDto.date) {
      const date = new Date(updateEventsDto.date);
      if (date <= new Date()) {
        throw new ConflictException('Event must be in the future');
      }
      updateEventsDto.date = date;
    }

    Object.assign(event, updateEventsDto);
    return this.eventsRepository.save(event);
  }

  async deleteEvent(id: string): Promise<Events> {
    const event = await this.eventsRepository.findOneBy({ id });
    if (!event) {
      throw new ConflictException('Event Not Found!');
    }
    return await this.eventsRepository.remove(event);
  }
}
