import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import RuleSetEntity from './ruleset.entity';
import { Field, Operator } from '../types/enums';
import { IStatement } from '../types/interfaces';
import { RuleEntity } from './rule.entity';

@Entity('statement')
export class StatementEntity implements IStatement {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => RuleSetEntity, (r) => r.rules )
	rules: RuleEntity;

	@Column({ type: 'enum', enum: Field })
	field: Field;

	@Column({ type: 'enum', enum: Operator })
	operator: Operator;

	@Column()
	value: string;
}
