import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/services.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [DatabaseModule, UsersModule, AuthModule, ServicesModule, PublicModule],
})
export class AppModule {}
