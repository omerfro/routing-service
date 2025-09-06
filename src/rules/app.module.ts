import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RuleEntity } from './entities/rule.entity';
import RuleSetEntity from './entities/ruleset.entity';
import { RoutingService } from './services/routing.service';
import RoutingController from './controllers/routing.controller';
import { RuleRepository } from './repositories/rule.repository';

@Module({
	imports: [
		TypeOrmModule.forFeature([RuleSetEntity, RuleEntity]),
	],
	controllers: [RoutingController],
	providers: [
		RoutingService,
		RuleRepository,
	],
})
export class RoutingAppModule {}
