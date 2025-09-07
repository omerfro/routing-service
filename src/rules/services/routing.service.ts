import { Injectable, NotFoundException } from "@nestjs/common";
import { ICreateContactInput, ICreateRuleInput, ICreateRuleSetInput, IRule, IRuleSet, IUpdateRuleInput } from "../types/interfaces";
import { RuleRepository } from "../repositories/rule.repository";

@Injectable()
export class RoutingService {
	constructor (
		private ruleRepository: RuleRepository
	) {}

	async update(input: IUpdateRuleInput) {
		await this.ruleRepository.updateRule(input);
	}

	async create(input: ICreateRuleSetInput) {
		await this.ruleRepository.createRule(input);
	}

	async contactProcessor(input: ICreateContactInput, ruleSetId: number) {
		// Consider store the contact info in DB
		const rulesets = await this.ruleRepository.getActiveRulesets(ruleSetId);

		if (!rulesets){
			throw new NotFoundException('No active ruleset found');
		}

		for (const rule of rulesets.rules) {
			if (this.matchesRule(input, rule)) {
				return rule.memberId;
			}
		}

		return rulesets.defaultMemberId;
	}

	private matchesRule(contact: ICreateContactInput, rule: IRule): boolean {
		for (const stmt of rule.statements) {
			const { field, operator, value } = stmt;
	
			// get the field value from contact (may be undefined)
			const contactValue = (contact as any)[field];
	
			if (contactValue === undefined || contactValue === null) {
				continue; // skip if contact doesn't have this field
			}
	
		  	switch (operator) {
				case '=':
			  		if (contactValue == value) return true;
			  		break;
				case '>':
			  		if (Number(contactValue) > Number(value)) return true;
			  		break;
				case '<':
			  		if (Number(contactValue) < Number(value)) return true;
			  		break;
				default:
			  		break;
		  	}
		}
		return false;
	  
	}

}