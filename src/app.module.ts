import { Module } from '@nestjs/common';
import { RoutingAppModule } from './rules/app.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import dataSource from './data-source';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(dataSource.options),
    RoutingAppModule,
	],
})
export class AppModule {}
