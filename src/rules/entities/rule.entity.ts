import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import RuleSetEntity from './ruleset.entity';
import { Field, Operator } from '../types/enums';
import { IRule, IRuleSet } from '../types/interfaces';
import { StatementEntity } from './statement.entity';

@Entity('rule')
export class RuleEntity implements IRule {
	@PrimaryGeneratedColumn()
	id: number;

	@ManyToOne(() => RuleSetEntity, (r) => r.rules )
	ruleset: RuleSetEntity;

	@OneToMany(() => StatementEntity, (s) => s.rules )
	statements: StatementEntity[];

	@Column()
	memberId: string;
	
	@Column({ name: 'first_seen', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP' })
	firstSeen: number;
		
	@Column({ name: 'last_seen', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP' })
	lastSeen: number;
}
