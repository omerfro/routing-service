import { Type } from "class-transformer";
import { IsArray, IsString, ValidateNested } from "class-validator";
import { CreateStatementInput } from "./createStatementInput";

export class CreateRuleInput {
	@IsString()
	memberId: string;

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => CreateStatementInput)
	statements: CreateStatementInput[];
}