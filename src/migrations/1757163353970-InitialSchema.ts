import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1757163353970 implements MigrationInterface {
    name = 'InitialSchema1757163353970'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "rule" ("id" SERIAL NOT NULL, "memberId" character varying NOT NULL, "first_seen" TIMESTAMP NOT NULL DEFAULT now(), "last_seen" TIMESTAMP NOT NULL DEFAULT now(), "rulesetId" integer, CONSTRAINT "PK_a5577f464213af7ffbe866e3cb5" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "rule_set" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "active" boolean NOT NULL, "default_member" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_b297de2aa110d7ac081e2bcd05f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."statement_field_enum" AS ENUM('CONTACT_COUNTRY', 'COMPANY_SIZE', 'COMPANY_HQ_COUNTRY', 'COMPANY_INDUSTRY', 'COMPANY_NAME', 'CONTACT_DEVICE', 'FIRST_PAGE', 'FIRST_SEEN', 'LAST_SEEN')`);
        await queryRunner.query(`CREATE TYPE "public"."statement_operator_enum" AS ENUM('=', '>', '<')`);
        await queryRunner.query(`CREATE TABLE "statement" ("id" SERIAL NOT NULL, "field" "public"."statement_field_enum" NOT NULL, "operator" "public"."statement_operator_enum" NOT NULL, "value" character varying NOT NULL, "rulesId" integer, CONSTRAINT "PK_d2ef88cb44b99f3332a1eebb96f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "contact" ("id" SERIAL NOT NULL, "country" character varying NOT NULL, "size" integer NOT NULL, "company_country" character varying NOT NULL, "industry" character varying NOT NULL, "company_name" character varying NOT NULL, "device" character varying NOT NULL, "first_page" character varying NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_2cbbe00f59ab6b3bb5b8d19f989" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "rule" ADD CONSTRAINT "FK_d0e9e005608cb37b68e13f3b6a5" FOREIGN KEY ("rulesetId") REFERENCES "rule_set"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "statement" ADD CONSTRAINT "FK_05d4761ac068e6199f1f91b7b7f" FOREIGN KEY ("rulesId") REFERENCES "rule_set"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "statement" DROP CONSTRAINT "FK_05d4761ac068e6199f1f91b7b7f"`);
        await queryRunner.query(`ALTER TABLE "rule" DROP CONSTRAINT "FK_d0e9e005608cb37b68e13f3b6a5"`);
        await queryRunner.query(`DROP TABLE "contact"`);
        await queryRunner.query(`DROP TABLE "statement"`);
        await queryRunner.query(`DROP TYPE "public"."statement_operator_enum"`);
        await queryRunner.query(`DROP TYPE "public"."statement_field_enum"`);
        await queryRunner.query(`DROP TABLE "rule_set"`);
        await queryRunner.query(`DROP TABLE "rule"`);
    }

}
