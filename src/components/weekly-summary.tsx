import { useEffect, useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useServerFn } from '@tanstack/react-start';
import { getWeeklySummary, createWeeklySummary } from '@/lib/weekly-summary.functions';
import { Spinner, EmptyState } from './ui';
import { arabicDate } from '@/lib/stats';

type Summary = { text: string; createdAt: string; matches: number; goals: number };

export function WeeklySummarySection() {
  const load = useServerFn(getWeeklySummary); const make = useServerFn(createWeeklySummary);
  const [summary, setSummary] = useState<Summary | null>(null); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  useEffect(() => { load().then(r => setSummary(r)).catch(() => {}); }, [load]);
  async function generate() { setBusy(true); setError(''); try { const r = await make(); if (r.summary) setSummary(r.summary); else setError(r.error || 'تعذر إعداد الملخص'); } catch { setError('تعذر إعداد الملخص الآن'); } setBusy(false); }
  return <div className="panel p-6">
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4"><h2 className="panel-title"><Sparkles size={18} className="gold" />الملخص الأسبوعي الذكي</h2><button className="btn btn-primary btn-sm" onClick={generate} disabled={busy}>{busy ? <Spinner /> : <RefreshCw size={14} />}{busy ? 'جارٍ التحليل…' : 'توليد ملخص جديد'}</button></div>
    <p className="text-[11px] muted mb-4">يحلل نتائج وأحداث آخر 7 أيام ويكتب تقريراً عن أداء الفرق. يُحفظ آخر ملخص ولا يُعاد توليده إلا عند الضغط على الزر.</p>
    {error && <p className="text-xs text-red-300 mb-3">{error}</p>}
    {summary ? <><div className="flex gap-2 flex-wrap mb-4"><span className="badge badge-green">{summary.matches} مباراة</span><span className="badge badge-gold">{summary.goals} هدف</span><span className="badge badge-muted">{arabicDate(summary.createdAt.slice(0, 10))}</span></div><div className="body-copy whitespace-pre-line leading-8">{summary.text}</div></> : !busy && <EmptyState title="لم يُولَّد أي ملخص بعد" description="اضغط «توليد ملخص جديد» لإعداد أول تقرير." />}
  </div>;
}
