import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventsDTO } from './dto/create-events.dto';
import { UpdateEventsDto } from './dto/update-events.dto';
import { RegistrationsService } from 'src/registrations/registrations.service';
import { CreateRegistrationsDTO } from 'src/registrations/dto/create-registrations.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Events')
@Controller('events')
export class EventsController {
  constructor(
    private eventsService: EventsService,
    private regService: RegistrationsService,
  ) {}
  @ApiOperation({ summary: 'Create a new event' })
  @ApiResponse({
    status: 201,
    description: 'it will return the event in the response',
  })
  @Post()
  CreateEvent(@Body() createEventsDTO: CreateEventsDTO) {
    console.log(createEventsDTO);
    return this.eventsService.CreateEvent(createEventsDTO);
  }

  @ApiOperation({ summary: 'List all Events using pagination' })
  @ApiResponse({
    status: 200,
    description: 'it will return the array of eve',
  })
  @Get()
  getAllEvents(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number = 1,
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number = 10,
  ) {
    return this.eventsService.getAllEvents({
      page,
      limit,
    });
  }

  @ApiOperation({ summary: 'List a single Event' })
  @ApiResponse({
    status: 200,
    description: 'it will return event',
  })
  @Get(':id')
  getSingleEvent(
    @Param(
      'id',
      new ParseUUIDPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: string,
  ) {
    return this.eventsService.getSingleEvent(id);
  }

  @ApiOperation({ summary: 'Update Event' })
  @ApiResponse({
    status: 200,
    description: 'it will return event',
  })
  @Patch(':id')
  updateEvent(
    @Param(
      'id',
      new ParseUUIDPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: string,
    @Body() updateEventsDto: UpdateEventsDto,
  ) {
    return this.eventsService.updateEvent(id, updateEventsDto);
  }

  @ApiOperation({ summary: 'Delete Event' })
  @ApiResponse({
    status: 200, // generally it returns 204 on deleteion
    description: 'it will return event',
  })
  @Delete(':id')
  deleteEvent(
    @Param(
      'id',
      new ParseUUIDPipe({ errorHttpStatusCode: HttpStatus.NOT_ACCEPTABLE }),
    )
    id: string,
  ) {
    return this.eventsService.deleteEvent(id);
  }

  @ApiOperation({ summary: 'List All Registered Events' })
  @ApiResponse({
    status: 200, // generally it returns 204 on deleteion
    description: 'it will return registrations of  events',
  })
  @Get(':eventId/registrations')
  registerations(@Param('eventId', ParseUUIDPipe) eventId: string) {
    return this.regService.getAllRegisterations(eventId);
  }

  @ApiOperation({ summary: 'Create a Registration for an Event' })
  @ApiResponse({
    status: 201, // generally it returns 204 on deleteion
    description: 'it will return registerd Event',
  })
  @Post(':eventId/register')
  register(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Body() createRegistraionsDTO: CreateRegistrationsDTO,
  ) {
    console.log(createRegistraionsDTO);
    console.log(eventId);
    return this.regService.register(eventId, createRegistraionsDTO);
  }
}
