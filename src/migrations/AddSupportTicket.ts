import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSupportTicket1680000000000 implements MigrationInterface {
    name = 'AddSupportTicket1680000000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "support_ticket" (
                "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
                "createdAt" datetime NOT NULL DEFAULT (datetime('now')),
                "updatedAt" datetime NOT NULL DEFAULT (datetime('now')),
                "subject" varchar NOT NULL,
                "message" text NOT NULL,
                "status" varchar NOT NULL DEFAULT ('OPEN'),
                "priority" varchar NOT NULL DEFAULT ('MEDIUM'),
                "customerId" integer,
                "createdById" integer
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "support_ticket"`);
    }
}
