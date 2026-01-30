import { db } from "./db";
import { analysisItems, type AnalysisItem, type InsertAnalysisItem } from "@shared/schema";

export interface IStorage {
  getAnalysisItems(): Promise<AnalysisItem[]>;
  createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem>;
}

export class DatabaseStorage implements IStorage {
  async getAnalysisItems(): Promise<AnalysisItem[]> {
    return await db.select().from(analysisItems).orderBy(analysisItems.order);
  }

  async createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem> {
    const [newItem] = await db.insert(analysisItems).values(item).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
