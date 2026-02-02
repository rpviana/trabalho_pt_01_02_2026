import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const analysisItems = pgTable("analysis_items", {
  id: serial("id").primaryKey(),
  stanzaIndex: integer("stanza_index").notNull(), // 0, 1, 2, 3
  questionLabel: text("question_label").notNull(), // e.g., "1.", "2. a)"
  questionText: text("question_text").notNull(),
  answerText: text("answer_text").notNull(),
  order: integer("order").notNull(),
});

export const manuscripts = pgTable("manuscripts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  order: integer("order").notNull(),
});

export const insertAnalysisItemSchema = createInsertSchema(analysisItems).omit({ id: true });
export const insertManuscriptSchema = createInsertSchema(manuscripts).omit({ id: true });

export type AnalysisItem = typeof analysisItems.$inferSelect;
export type InsertAnalysisItem = z.infer<typeof insertAnalysisItemSchema>;
export type Manuscript = typeof manuscripts.$inferSelect;
export type InsertManuscript = z.infer<typeof insertManuscriptSchema>;
