import { db } from "./db";
import { analysisItems, manuscripts, type AnalysisItem, type InsertAnalysisItem, type Manuscript, type InsertManuscript } from "@shared/schema";

export interface IStorage {
  getAnalysisItems(): Promise<AnalysisItem[]>;
  createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem>;
  getManuscripts(): Promise<Manuscript[]>;
  createManuscript(item: InsertManuscript): Promise<Manuscript>;
}

export class DatabaseStorage implements IStorage {
  async getAnalysisItems(): Promise<AnalysisItem[]> {
    return await db.select().from(analysisItems).orderBy(analysisItems.order);
  }

  async createAnalysisItem(item: InsertAnalysisItem): Promise<AnalysisItem> {
    const [newItem] = await db.insert(analysisItems).values(item).returning();
    return newItem;
  }

  async getManuscripts(): Promise<Manuscript[]> {
    return await db.select().from(manuscripts).orderBy(manuscripts.order);
  }

  async createManuscript(item: InsertManuscript): Promise<Manuscript> {
    const [newItem] = await db.insert(manuscripts).values(item).returning();
    return newItem;
  }
}

export const storage = new DatabaseStorage();
