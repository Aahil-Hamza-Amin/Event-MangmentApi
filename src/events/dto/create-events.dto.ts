import { ApiProperty } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { CreateRegistrationsDTO } from 'src/registrations/dto/create-registrations.dto';

export class CreateEventsDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  title: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty()
  @IsDateString()
  @IsNotEmpty()
  date: Date;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  @IsNotEmpty()
  capacity: number;

  @ApiProperty()
  @IsOptional()
  registrations: CreateRegistrationsDTO[];
}
