import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1757159400227 implements MigrationInterface {
    name = 'InitialMigration1757159400227'
	
    public async up(queryRunner: QueryRunner): Promise<void> {
        // Create enum types
        await queryRunner.query(`CREATE TYPE "field_enum" AS ENUM('contact_country','company_size','company_hq','company_industry','company_name','contact_device','first_page','first_seen','last_seen')`);
        await queryRunner.query(`CREATE TYPE "operator_enum" AS ENUM('=','>','<')`);

        // RuleSet table
        await queryRunner.query(`
            CREATE TABLE "rule_set_entity" (
                "id" SERIAL PRIMARY KEY,
                "name" varchar NOT NULL,
                "active" boolean NOT NULL,
                "default_member" varchar NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "updated_at" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Rule table
        await queryRunner.query(`
            CREATE TABLE "rule_entity" (
                "id" SERIAL PRIMARY KEY,
                "memberId" varchar NOT NULL,
                "first_seen" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "last_seen" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                "rulesetId" integer,
                CONSTRAINT "FK_rule_ruleset" FOREIGN KEY ("rulesetId") REFERENCES "rule_set_entity"("id") ON DELETE CASCADE
            )
        `);

        // Statement table
        await queryRunner.query(`
            CREATE TABLE "statement_entity" (
                "id" SERIAL PRIMARY KEY,
                "field" "field_enum" NOT NULL,
                "operator" "operator_enum" NOT NULL,
                "value" varchar NOT NULL,
                "ruleId" integer,
                CONSTRAINT "FK_statement_rule" FOREIGN KEY ("ruleId") REFERENCES "rule_entity"("id") ON DELETE CASCADE
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "statement_entity"`);
        await queryRunner.query(`DROP TABLE "rule_entity"`);
        await queryRunner.query(`DROP TABLE "rule_set_entity"`);
        await queryRunner.query(`DROP TYPE "field_enum"`);
        await queryRunner.query(`DROP TYPE "operator_enum"`);
    }
}
