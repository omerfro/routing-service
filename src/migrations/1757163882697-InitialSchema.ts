import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1757163882697 implements MigrationInterface {
    name = 'InitialSchema1757163882697'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "statement" DROP CONSTRAINT "FK_statement_rule"`);
        await queryRunner.query(`ALTER TABLE "rule" DROP CONSTRAINT "FK_rule_ruleset"`);
        await queryRunner.query(`ALTER TABLE "statement" RENAME COLUMN "ruleId" TO "rulesId"`);
        await queryRunner.query(`CREATE TABLE "contact" ("id" SERIAL NOT NULL, "country" character varying NOT NULL, "size" integer NOT NULL, "company_country" character varying NOT NULL, "industry" character varying NOT NULL, "company_name" character varying NOT NULL, "device" character varying NOT NULL, "first_page" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_2cbbe00f59ab6b3bb5b8d19f989" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TYPE "public"."field_enum" RENAME TO "field_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."statement_field_enum" AS ENUM('CONTACT_COUNTRY', 'COMPANY_SIZE', 'COMPANY_HQ_COUNTRY', 'COMPANY_INDUSTRY', 'COMPANY_NAME', 'CONTACT_DEVICE', 'FIRST_PAGE', 'FIRST_SEEN', 'LAST_SEEN')`);
        await queryRunner.query(`ALTER TABLE "statement" ALTER COLUMN "field" TYPE "public"."statement_field_enum" USING "field"::"text"::"public"."statement_field_enum"`);
        await queryRunner.query(`DROP TYPE "public"."field_enum_old"`);
        await queryRunner.query(`ALTER TYPE "public"."operator_enum" RENAME TO "operator_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."statement_operator_enum" AS ENUM('=', '>', '<')`);
        await queryRunner.query(`ALTER TABLE "statement" ALTER COLUMN "operator" TYPE "public"."statement_operator_enum" USING "operator"::"text"::"public"."statement_operator_enum"`);
        await queryRunner.query(`DROP TYPE "public"."operator_enum_old"`);
        await queryRunner.query(`ALTER TABLE "rule" ALTER COLUMN "first_seen" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "rule" ALTER COLUMN "last_seen" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "rule_set" ALTER COLUMN "created_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "rule_set" ALTER COLUMN "updated_at" SET DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "statement" ADD CONSTRAINT "FK_05d4761ac068e6199f1f91b7b7f" FOREIGN KEY ("rulesId") REFERENCES "rule_set"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "rule" ADD CONSTRAINT "FK_d0e9e005608cb37b68e13f3b6a5" FOREIGN KEY ("rulesetId") REFERENCES "rule_set"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "rule" DROP CONSTRAINT "FK_d0e9e005608cb37b68e13f3b6a5"`);
        await queryRunner.query(`ALTER TABLE "statement" DROP CONSTRAINT "FK_05d4761ac068e6199f1f91b7b7f"`);
        await queryRunner.query(`ALTER TABLE "rule_set" ALTER COLUMN "updated_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "rule_set" ALTER COLUMN "created_at" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "rule" ALTER COLUMN "last_seen" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`ALTER TABLE "rule" ALTER COLUMN "first_seen" SET DEFAULT CURRENT_TIMESTAMP`);
        await queryRunner.query(`CREATE TYPE "public"."operator_enum_old" AS ENUM('=', '>', '<')`);
        await queryRunner.query(`ALTER TABLE "statement" ALTER COLUMN "operator" TYPE "public"."operator_enum_old" USING "operator"::"text"::"public"."operator_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."statement_operator_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."operator_enum_old" RENAME TO "operator_enum"`);
        await queryRunner.query(`CREATE TYPE "public"."field_enum_old" AS ENUM('contact_country', 'company_size', 'company_hq', 'company_industry', 'company_name', 'contact_device', 'first_page', 'first_seen', 'last_seen')`);
        await queryRunner.query(`ALTER TABLE "statement" ALTER COLUMN "field" TYPE "public"."field_enum_old" USING "field"::"text"::"public"."field_enum_old"`);
        await queryRunner.query(`DROP TYPE "public"."statement_field_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."field_enum_old" RENAME TO "field_enum"`);
        await queryRunner.query(`DROP TABLE "contact"`);
        await queryRunner.query(`ALTER TABLE "statement" RENAME COLUMN "rulesId" TO "ruleId"`);
        await queryRunner.query(`ALTER TABLE "rule" ADD CONSTRAINT "FK_rule_ruleset" FOREIGN KEY ("rulesetId") REFERENCES "rule_set"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "statement" ADD CONSTRAINT "FK_statement_rule" FOREIGN KEY ("ruleId") REFERENCES "rule"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

}
