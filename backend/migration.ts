import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddFieldsToTenant1694876400000 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumns("tenants", [
            new TableColumn({
                name: "email",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "password",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "firstName",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "lastName",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "companyName",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "industry",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "companySize",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "website",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "businessAddress",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "city",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "state",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "zipCode",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "country",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "taxId",
                type: "varchar",
                isNullable: true,
            }),
            new TableColumn({
                name: "vatNumber",
                type: "varchar",
                isNullable: true,
            }),
        ]);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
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
