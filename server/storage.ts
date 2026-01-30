import { db } from "./db";
import { analysisItems, type AnalysisItem, type InsertAnalysisItem } from "@shared/schema";

export interface IStorage {
  getAnalysisItems(): Promise<AnalysisItem[]>;
  createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem>;
  clearAnalysisItems(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getAnalysisItems(): Promise<AnalysisItem[]> {
    return await db.select().from(analysisItems).orderBy(analysisItems.order);
  }

  async createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem> {
    const [newItem] = await db.insert(analysisItems).values(item).returning();
    return newItem;
  }

  async clearAnalysisItems(): Promise<void> {
    const { sql } = await import("drizzle-orm");
    await db.execute(sql`TRUNCATE TABLE analysis_items RESTART IDENTITY`);
  }
}

export const storage = new DatabaseStorage();
