import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1700000000000 implements MigrationInterface {
  name = 'Init1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.query(`
      CREATE TABLE "user" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "email" VARCHAR NOT NULL UNIQUE,
        "name" VARCHAR NOT NULL,
        "passwordHash" VARCHAR NOT NULL,
        "role" VARCHAR NOT NULL DEFAULT 'user',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "contact" (
        "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
        "name" VARCHAR NOT NULL,
        "email" VARCHAR,
        "phone" VARCHAR,
        "photo" VARCHAR,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "ownerId" uuid,
        CONSTRAINT "FK_contact_owner" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`CREATE INDEX "IDX_contact_name" ON "contact" ("name")`);
    await queryRunner.query(`CREATE INDEX "IDX_contact_email" ON "contact" ("email")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_contact_email"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_contact_name"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "contact"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "user"`);
  }
}