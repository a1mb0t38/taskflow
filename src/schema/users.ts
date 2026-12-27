import { integer, pgTable, varchar } from "drizzle-orm/pg-core";


export const usersTable = pgTable("users", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length: 255}).notNull(),
    age: integer().notNull(),
    email: varchar({length: 255}).notNull().unique(),
    phone: varchar({length: 20}).unique(),
})


// isDone: boolean("is_done").notNull().default(false),
// createdAt: timestanp("created_at", {withTimezone: true}).notNull().defaultNow(),