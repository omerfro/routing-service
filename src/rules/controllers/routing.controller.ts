import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { RoutingService } from "../services/routing.service";
import { ICreateContactInput, ICreateRuleInput, IUpdateRuleInput } from "../types/interfaces";
import { CreateRuleSetInput } from "./inputs/createRuleSetInput";

@Controller('rule')
export default class RoutingController {

	constructor(
		private routingService: RoutingService
	) {}

	@Post('')
	async createRule(
		@Body() input: CreateRuleSetInput,
	) {
		// input validation
		try {
			return await this.routingService.create(input);
		}
		catch (err) {
			throw new Error(err);
		}
	}

	@Patch('')
	async updateRule(
		@Body() input: IUpdateRuleInput,
	) {
		// input validation
		try {
			return await this.routingService.update(input);
		}
		catch (err) {
			throw new Error(err);
		}
	}

	@Get('/calculate/:ruleSetId')
	async calculateMember(
		@Param('ruleSetId') ruleSetId: number,
		@Body() input: ICreateContactInput,
	) {
		// input validation
		try {
			return await this.routingService.contactProcessor(input, ruleSetId);
		}
		catch (err) {
			throw new Error(err);
		}
	}
}