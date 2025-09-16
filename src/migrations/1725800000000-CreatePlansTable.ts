import { MigrationInterface, QueryRunner } from "typeorm";

export class CreatePlansTable1725800000000 implements MigrationInterface {
  name = 'CreatePlansTable1725800000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    await queryRunner.query(`
      CREATE TABLE "plans" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "name" varchar(50) NOT NULL,
        "price_id" varchar(100),
        "price_usd" int NOT NULL,
        "currency" varchar(10) NOT NULL DEFAULT 'usd',
        "interval" varchar(10) NOT NULL,
        "features" text[] DEFAULT '{}',
        "created_at" TIMESTAMP NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP NOT NULL DEFAULT now()
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "plans"`);
  }
}
