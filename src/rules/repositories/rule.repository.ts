import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ICreateContactInput, ICreateRuleInput, IRuleSet, IUpdateRuleInput } from "../types/interfaces";
import RuleEntity from "../entities/ruleset.entity";

@Injectable()
export class RuleRepository {
	
	constructor(
		@InjectRepository(RuleEntity) private ruleRepository: Repository<RuleEntity>,
	) {}

	async createRule(entity: ICreateRuleInput): Promise<number> {
		const now = Date.now();
		const res = await this.ruleRepository.insert({
			...entity,
			createdAt: now,
			updatedAt: now,
		});

		return res.identifiers[0].id;
	}

	async updateRule(entity: IUpdateRuleInput): Promise<number> {
		const now = Date.now();
		const res = await this.ruleRepository.insert({
			...entity,
			createdAt: now,
			updatedAt: now,
		});

		return res.identifiers[0].id;
	}

	async getActiveRulesets(ruleSetId: number) {
		return await this.ruleRepository.findOne({
			where: { active: true, id: ruleSetId },
			relations: ['rules'],
			order: { rules: { lastSeen: 'ASC' } }
		});
	}
}