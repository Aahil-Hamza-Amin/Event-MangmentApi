import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './events/events.module';
import { RegistrationsModule } from './registrations/registrations.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Events } from './events/events.entity';
import { Registrations } from './registrations/registrations.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    EventsModule,
    RegistrationsModule,
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: 'postgres',
        // host: 'localhost',  // For Local Postgres
        port: 5432,
        username: 'postgres',
        password: 'root',
        database: 'nestjs_db',
        url:
          process.env.DATABASE_URL ||
          'postgres://postgres:root@postgres:5432/nestjs_db',
        autoLoadEntities: true,
        // entities: [Events, Registrations],
        synchronize: true,
      }),
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  constructor(private dataSource: DataSource) {
    console.log('Db Name :', dataSource.driver.database);
  }
}
