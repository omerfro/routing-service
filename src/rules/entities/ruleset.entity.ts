import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { RuleEntity } from "./rule.entity";
import { IRuleSet } from "../types/interfaces";

@Entity('rule_set')
export default class RuleSetEntity implements IRuleSet {

	@PrimaryGeneratedColumn('increment')
	id: number;

	@Column({ nullable: false })
	name: string;

	@Column({ nullable: false })
	active: boolean;

	// The default member to assign if no rules match
	@Column({ name: 'default_member', nullable: false })
	defaultMemberId: string;

	@OneToMany(() => RuleEntity, (rule) => rule.ruleset )
	rules: RuleEntity[];

	@Column({ name: 'created_at', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP', nullable: false })
	createdAt: number;
	
	@Column({ name: 'updated_at', type: 'timestamp without time zone', default: () => 'CURRENT_TIMESTAMP', nullable: false })
	updatedAt: number;
}
