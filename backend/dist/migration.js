"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddFieldsToTenant1694876400000 = void 0;
const typeorm_1 = require("typeorm");
class AddFieldsToTenant1694876400000 {
    async up(queryRunner) {
        await queryRunner.addColumns("tenants", [
            new typeorm_1.TableColumn({
                name: "email",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "password",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "firstName",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "lastName",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "companyName",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "industry",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "companySize",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "website",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "businessAddress",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "city",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "state",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "zipCode",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "country",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "taxId",
                type: "varchar",
                isNullable: true,
            }),
            new typeorm_1.TableColumn({
                name: "vatNumber",
                type: "varchar",
                isNullable: true,
            }),
        ]);
    }
    async down(queryRunner) {
        await queryRunner.dropColumns("tenants", [
            "email",
            "password",
            "firstName",
            "lastName",
            "companyName",
            "industry",
            "companySize",
            "website",
            "businessAddress",
            "city",
            "state",
            "zipCode",
            "country",
            "taxId",
            "vatNumber",
        ]);
    }
}
exports.AddFieldsToTenant1694876400000 = AddFieldsToTenant1694876400000;
//# sourceMappingURL=migration.js.map