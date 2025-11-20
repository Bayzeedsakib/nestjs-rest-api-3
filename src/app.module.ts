import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './users/user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserService } from './users/users.service';
import { UserController } from './users/users.controller';

@Module({
  imports: [
    // 1. Load the .env file globally
    ConfigModule.forRoot({
      isGlobal: true, // Makes the ConfigService available everywhere
    }),

    // 2. Configure TypeORM using environment variables
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule], // Make ConfigService available here
      useFactory: (configService: ConfigService) => ({
        type: configService.get<string>('DB_TYPE') as 'postgres', // Read DB_TYPE
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),

        // List all entities used in the application
        entities: [User],

        // Recommended for development/testing only
        synchronize: true,

        // Or for production, use the migrations path:
        // synchronize: false,
        // migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
        // migrationsRun: false,
      }),
      inject: [ConfigService], // Inject the ConfigService into the factory function
    }),

    UsersModule,
  ],
})
export class AppModule {}
