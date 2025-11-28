import { forwardRef, Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Events } from './events.entity';
import { RegistrationsModule } from 'src/registrations/registrations.module';

@Module({
  controllers: [EventsController],
  providers: [EventsService],
  imports: [
    TypeOrmModule.forFeature([Events]),
    forwardRef(() => RegistrationsModule),
  ],
  exports: [EventsService],
})
export class EventsModule {}
