import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  // Added by hand: first remove the links from festivals to equipment (and any /admin lock on an
  // equipment record). Otherwise those rows would stay behind, empty, once the equipment column is gone.
  await db.execute(sql`
   DELETE FROM "clinics_rels" WHERE "equipment_id" IS NOT NULL;
   DELETE FROM "payload_locked_documents_rels" WHERE "equipment_id" IS NOT NULL;`)
  await db.execute(sql`
   CREATE TABLE "genres" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"city" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "equipment" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "equipment" CASCADE;
  -- IF EXISTS (added by hand): DROP TABLE "equipment" CASCADE above already removed this link.
  ALTER TABLE "clinics_rels" DROP CONSTRAINT IF EXISTS "clinics_rels_equipment_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_equipment_fk";
  
  DROP INDEX "clinics_rels_equipment_id_idx";
  DROP INDEX "payload_locked_documents_rels_equipment_id_idx";
  ALTER TABLE "clinics" ADD COLUMN "start_date" timestamp(3) with time zone;
  ALTER TABLE "clinics" ADD COLUMN "end_date" timestamp(3) with time zone;
  ALTER TABLE "clinics" ADD COLUMN "price" numeric;
  ALTER TABLE "clinics" ADD COLUMN "location_id" integer;
  ALTER TABLE "clinics_rels" ADD COLUMN "genres_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "genres_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "locations_id" integer;
  CREATE UNIQUE INDEX "genres_slug_idx" ON "genres" USING btree ("slug");
  CREATE INDEX "genres_updated_at_idx" ON "genres" USING btree ("updated_at");
  CREATE INDEX "genres_created_at_idx" ON "genres" USING btree ("created_at");
  CREATE UNIQUE INDEX "locations_slug_idx" ON "locations" USING btree ("slug");
  CREATE INDEX "locations_updated_at_idx" ON "locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "locations" USING btree ("created_at");
  ALTER TABLE "clinics" ADD CONSTRAINT "clinics_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "clinics_rels" ADD CONSTRAINT "clinics_rels_genres_fk" FOREIGN KEY ("genres_id") REFERENCES "public"."genres"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_genres_fk" FOREIGN KEY ("genres_id") REFERENCES "public"."genres"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "clinics_location_idx" ON "clinics" USING btree ("location_id");
  CREATE INDEX "clinics_rels_genres_id_idx" ON "clinics_rels" USING btree ("genres_id");
  CREATE INDEX "payload_locked_documents_rels_genres_id_idx" ON "payload_locked_documents_rels" USING btree ("genres_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("locations_id");
  ALTER TABLE "clinics" DROP COLUMN "day";
  ALTER TABLE "clinics" DROP COLUMN "capacity";
  ALTER TABLE "clinics_rels" DROP COLUMN "equipment_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "equipment_id";
  DROP TYPE "public"."enum_clinics_day";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_clinics_day" AS ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday');
  CREATE TABLE "equipment" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "genres" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "genres" CASCADE;
  DROP TABLE "locations" CASCADE;
  -- IF EXISTS (added by hand): the two DROP TABLE ... CASCADE above already removed these links.
  ALTER TABLE "clinics" DROP CONSTRAINT IF EXISTS "clinics_location_id_locations_id_fk";
  
  ALTER TABLE "clinics_rels" DROP CONSTRAINT IF EXISTS "clinics_rels_genres_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_genres_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_locations_fk";
  
  DROP INDEX "clinics_location_idx";
  DROP INDEX "clinics_rels_genres_id_idx";
  DROP INDEX "payload_locked_documents_rels_genres_id_idx";
  DROP INDEX "payload_locked_documents_rels_locations_id_idx";
  -- Going back cannot restore the removed weekdays: every festival gets Saturday; correct it in /admin.
  ALTER TABLE "clinics" ADD COLUMN "day" "enum_clinics_day" NOT NULL DEFAULT 'Saturday';
  ALTER TABLE "clinics" ADD COLUMN "capacity" numeric;
  ALTER TABLE "clinics_rels" ADD COLUMN "equipment_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "equipment_id" integer;
  CREATE UNIQUE INDEX "equipment_slug_idx" ON "equipment" USING btree ("slug");
  CREATE INDEX "equipment_updated_at_idx" ON "equipment" USING btree ("updated_at");
  CREATE INDEX "equipment_created_at_idx" ON "equipment" USING btree ("created_at");
  ALTER TABLE "clinics_rels" ADD CONSTRAINT "clinics_rels_equipment_fk" FOREIGN KEY ("equipment_id") REFERENCES "public"."equipment"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_equipment_fk" FOREIGN KEY ("equipment_id") REFERENCES "public"."equipment"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "clinics_rels_equipment_id_idx" ON "clinics_rels" USING btree ("equipment_id");
  CREATE INDEX "payload_locked_documents_rels_equipment_id_idx" ON "payload_locked_documents_rels" USING btree ("equipment_id");
  ALTER TABLE "clinics" DROP COLUMN "start_date";
  ALTER TABLE "clinics" DROP COLUMN "end_date";
  ALTER TABLE "clinics" DROP COLUMN "price";
  ALTER TABLE "clinics" DROP COLUMN "location_id";
  ALTER TABLE "clinics_rels" DROP COLUMN "genres_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "genres_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "locations_id";`)
}
