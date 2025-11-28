import { forwardRef, Module } from '@nestjs/common';
import { RegistrationsService } from './registrations.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Registrations } from './registrations.entity';
import { Events } from 'src/events/events.entity';
import { EventsModule } from 'src/events/events.module';

@Module({
  providers: [RegistrationsService],
  imports: [
    TypeOrmModule.forFeature([Registrations, Events]),
    forwardRef(() => EventsModule),
  ],
  exports: [RegistrationsService],
})
export class RegistrationsModule {}
