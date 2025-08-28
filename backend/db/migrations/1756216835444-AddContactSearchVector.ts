import { MigrationInterface, QueryRunner } from "typeorm";

export class AddContactSearchVector1756216835444 implements MigrationInterface {
  name = 'AddContactSearchVector1756216835444';
    
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "contact" ADD "search_vector" tsvector GENERATED ALWAYS AS (
      setweight(to_tsvector('english', coalesce("name", '')), 'A') ||
      setweight(to_tsvector('english', coalesce("email", '')), 'B') ||
      setweight(to_tsvector('english', coalesce("phone", '')), 'C')
      ) STORED;`,
    );
    
    await queryRunner.query(
      `CREATE INDEX "IDX_contact_search_vector" ON "contact" USING GIN ("search_vector");`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_contact_search_vector";`,
    );
    
    await queryRunner.query(
      `ALTER TABLE "contact" DROP COLUMN "search_vector";`,
    );
  }
}
