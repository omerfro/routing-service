import { IsEnum, IsString } from "class-validator";
import { Field, Operator } from "src/rules/types/enums";

export class CreateStatementInput {
	@IsEnum(Field)
	field: Field;

	@IsEnum(Operator)
	operator: Operator;
	
	@IsString()
	value: string;
}