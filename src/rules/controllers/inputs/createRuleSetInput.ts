import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsString, ValidateNested } from "class-validator";
import { CreateRuleInput } from "./createRuleInput";

export class CreateRuleSetInput {
	@IsString()
  	name: string;

	@IsString()
  	defaultMemberId: string;

	@IsBoolean()
	active: boolean;

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateRuleInput)
	rules: CreateRuleInput[];
}