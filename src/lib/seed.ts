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

let executed = false;

export async function ensureSeeded() {
  if (executed) return;
  try {
    // 1. تنظيف أي تكرار للاعبين مع إبقاء النسخة الأصلية
    await db.execute(sql`
      DELETE FROM players 
      WHERE id NOT IN (
        SELECT MIN(id) 
        FROM players 
        GROUP BY name, "teamId"
      )
    `);

    // 2. تحديث نتائج وتوقيتات وملاعب الـ 17 مباراة وحقن كافة الأهداف والبطاقات الرسمية
    await db.execute(sql`
      DO $$
      BEGIN
        -- تحديث نتائج دوري الفهود للمحترفين (8 مباريات)
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 3, "awayScore" = 0, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 25;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 3, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 26;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 0, "awayScore" = 0, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 27;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 3, "awayScore" = 3, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 28;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 0, time = '14:30', stadium = 'ملعب الفهود الرياضي' WHERE id = 29;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 2, "awayScore" = 1, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 30;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 3, "awayScore" = 3, time = '14:30', stadium = 'ملعب الفهود الرئيسي' WHERE id = 31;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 0, time = '15:00', stadium = 'ملعب الفهود الرئيسي' WHERE id = 45;

        -- تحديث نتائج دوري الفهود الدرجة الأولى (9 مباريات)
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 0, "awayScore" = 3, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 32;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 1, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 33;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 2, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 34;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 2, "awayScore" = 3, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 35;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 0, "awayScore" = 7, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 36;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 2, "awayScore" = 2, time = '14:30', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 37;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 1, "awayScore" = 3, time = '15:00', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 38;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 5, "awayScore" = 4, time = '15:00', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 39;
        UPDATE matches SET status = 'finished', minute = 90, "homeScore" = 4, "awayScore" = 6, time = '15:00', stadium = 'ملعب الراحل سامر رحيم الرياضي' WHERE id = 40;

        -- مسح الأحداث القديمة لتلك المباريات لمنع أي تكرار
        DELETE FROM match_events WHERE "matchId" IN (25, 26, 27, 28, 29, 30, 31, 45, 32, 33, 34, 35, 36, 37, 38, 39, 40);

        -- إدراج كافة الأحداث الرسمية (أهداف، إنذارات، وطرد) بدقة الدقيقة واللاعب
        INSERT INTO match_events ("matchId", "teamId", "playerId", type, minute) VALUES
        -- م25: الشباب ضد الوحدة (3 - 0)
        (25, 40, 297, 'goal', 21),
        (25, 40, 279, 'goal', 41),
        (25, 40, 296, 'goal', 76),

        -- م26: الميثاق ضد التضامن (1 - 3)
        (26, 45, 262, 'goal', 12),
        (26, 52, 661, 'red', 30),
        (26, 52, 666, 'goal', 41),
        (26, 45, 262, 'goal', 45),
        (26, 45, 255, 'goal', 73),

        -- م27: القادسية ضد المجد (0 - 0)
        (27, 43, 461, 'red', 16),

        -- م28: السلام ضد الحرية (3 - 3)
        (28, 50, 320, 'goal', 13),
        (28, 42, 325, 'goal', 27),
        (28, 50, 319, 'goal', 45),
        (28, 42, 390, 'goal', 47),
        (28, 42, 325, 'goal', 79),
        (28, 50, 304, 'goal', 80),

        -- م29: الزوراء ضد النجوم (1 - 0)
        (29, 49, 532, 'yellow', 5),
        (29, 48, 396, 'yellow', 10),
        (29, 48, 396, 'goal', 40),

        -- م30: الأحمدي ضد النجمة (2 - 1)
        (30, 47, 249, 'goal', 57),
        (30, 47, 250, 'goal', 59),
        (30, 54, NULL, 'goal', 63),
        (30, 47, 249, 'yellow', 64),
        (30, 47, 242, 'yellow', 67),
        (30, 47, 248, 'yellow', 84),

        -- م31: التآزر ضد الأمجاد (3 - 3)
        (31, 51, 636, 'goal', 24),
        (31, 46, NULL, 'goal', 26),
        (31, 51, 636, 'goal', 41),
        (31, 46, NULL, 'goal', 46),
        (31, 51, NULL, 'goal', 73),
        (31, 46, NULL, 'goal', 85),

        -- م45: الشباب ضد التضامن (1 - 0)
        (45, 40, 290, 'goal', 3),
        (45, 45, 251, 'red', 52),
        (45, 40, 290, 'red', 84),

        -- م32: الشهيد عدنان ضد النصر (0 - 3)
        (32, 62, 1451, 'goal', 55),
        (32, 62, 1451, 'goal', 63),
        (32, 62, 1453, 'goal', 72),

        -- م33: الكفاح ضد الصداقة (1 - 1)
        (33, 64, 1528, 'goal', 25),
        (33, 59, 2011, 'goal', 63),

        -- م34: الفرات ضد التحدي (1 - 2)
        (34, 63, 1661, 'goal', 22),
        (34, 63, 1661, 'goal', 28),
        (34, 44, 2151, 'goal', 70),

        -- م35: الرافدين ضد الهلال (2 - 3)
        (35, 61, 1532, 'goal', 9),
        (35, 61, 1532, 'goal', 30),
        (35, 61, 1547, 'goal', 32),
        (35, 56, 2054, 'goal', 58),
        (35, 56, 2041, 'goal', 65),

        -- م36: الخلود ضد المجري (0 - 7)
        (36, 57, 1410, 'goal', 1),
        (36, 57, 1410, 'goal', 5),
        (36, 57, 1425, 'goal', 31),
        (36, 57, 1425, 'goal', 39),
        (36, 57, 1410, 'goal', 45),
        (36, 57, 1418, 'goal', 57),
        (36, 57, 1425, 'goal', 68),

        -- م37: الإتفاق ضد الفتيان (2 - 2)
        (37, 58, 1684, 'goal', 17),
        (37, 58, 1684, 'goal', 27),
        (37, 65, 1785, 'goal', 29),
        (37, 65, 1770, 'goal', 50),

        -- م38: الشهيد عدنان ضد الكفاح (1 - 3)
        (38, 66, 2264, 'goal', 22),
        (38, 64, 1523, 'goal', 35),
        (38, 64, 1528, 'goal', 39),
        (38, 64, 1523, 'goal', 82),

        -- م39: النصر ضد التحدي (5 - 4)
        (39, 63, 1664, 'goal', 2),
        (39, 63, 1679, 'goal', 7),
        (39, 62, 1456, 'goal', 20),
        (39, 62, 1451, 'goal', 33),
        (39, 62, 1451, 'goal', 35),
        (39, 62, 1453, 'goal', 41),
        (39, 63, 1664, 'goal', 66),
        (39, 62, 1441, 'goal', 82),
        (39, 63, 1660, 'goal', 84),

        -- م40: الفرات ضد المجري (4 - 6)
        (40, 57, 1425, 'goal', 16),
        (40, 57, 1425, 'goal', 19),
        (40, 57, 1425, 'goal', 25),
        (40, 44, 2137, 'goal', 28),
        (40, 44, 2145, 'goal', 34),
        (40, 57, 1410, 'goal', 53),
        (40, 57, 1429, 'goal', 56),
        (40, 44, 2148, 'goal', 66),
        (40, 44, 2151, 'goal', 70),
        (40, 57, 1427, 'goal', 78);
      END $$;
    `);

    executed = true;
    console.log('[Seed] Matches and events synced successfully.');
  } catch (err) {
    console.error('[Seed Error]', err);
  }
}
