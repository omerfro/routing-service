import { Field, Operator } from "./enums";

export type ICreateContactInput = {

}

export type IUpdateContactInput = {

}

export type ICreateRuleSetInput = {
	name: string;
	active: boolean;
	defaultMemberId: string;
	rules: ICreateRuleInput[];
}

export type ICreateRuleInput = {
	statements: ICreateStatement[];
	memberId: string;
}

export type IUpdateRuleInput = {
	id: number;
	name: string;
	defaultMemberId: string;
	rules: IRule[];
}

export type IRuleSet = {
	id: number;
	name: string;
	active: boolean;
	defaultMemberId: string;
	rules: IRule[];
}

export type IRule = {
	id: number;
	statements: IStatement[];
	memberId: string;
	firstSeen: number;
	lastSeen: number;
}

export type ICreateStatement = {
	field: Field;
	operator: Operator;
	value: string;
}

export type IStatement = {
	id: number;
	field: Field;
	operator: Operator;
	value: string;
}