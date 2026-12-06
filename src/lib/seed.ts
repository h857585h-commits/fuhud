import { db } from '@/db';
import { sql } from 'drizzle-orm';

export function dateKey(date = new Date()) { 
  return new Date(date.getTime() + 3 * 3600000).toISOString().slice(0, 10); 
}
export function shiftDate(days: number) { 
  const d = new Date(); 
  d.setDate(d.getDate() + days); 
  return dateKey(d); 
}
export function seedEnabled() { return false; }

let cleaned = false;

export async function ensureSeeded() {
  if (cleaned) return;
  try {
    // حذف النسخ المكررة تلقائياً مع الإبقاء على النسخة الأصلية (أقل معرف ID)
    await db.execute(sql`
      DELETE FROM players 
      WHERE id NOT IN (
        SELECT MIN(id) 
        FROM players 
        GROUP BY name, "teamId"
      )
    `);
    cleaned = true;
    console.log('[Seed] Database cleaned: duplicate players removed successfully.');
  } catch (err) {
    console.error('[Seed Cleanup Error]', err);
  }
}
