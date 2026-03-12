import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const standards = await supabase.from('calea_standards').select('standard_id', { count: 'exact', head: true });
  const mapped = await supabase.from('policy_standard_mappings').select('standard_id', { count: 'exact', head: true });

  const total = standards.count ?? 0;
  const mappedCount = mapped.count ?? 0;

  return NextResponse.json({
    totalStandards: total,
    mappedStandards: mappedCount,
    readinessPercent: total ? Math.round((mappedCount / total) * 100) : 0
  });
}
