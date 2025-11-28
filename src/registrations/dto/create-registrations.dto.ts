import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { CreateEventsDTO } from 'src/events/dto/create-events.dto';

export class CreateRegistrationsDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty()
  @IsOptional()
  event?: CreateEventsDTO;
}
