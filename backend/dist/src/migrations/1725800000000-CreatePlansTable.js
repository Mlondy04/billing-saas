"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePlansTable1725800000000 = void 0;
class CreatePlansTable1725800000000 {
    name = 'CreatePlansTable1725800000000';
    async up(queryRunner) {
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
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "plans"`);
    }
}
exports.CreatePlansTable1725800000000 = CreatePlansTable1725800000000;
//# sourceMappingURL=1725800000000-CreatePlansTable.js.map