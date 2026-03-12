import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { loadStandardsFromCsv } from '@/lib/standards';

export async function POST() {
  const standards = await loadStandardsFromCsv();
  const result = await supabase.from('calea_standards').upsert(standards, { onConflict: 'standard_id' });

  if (result.error) {
    return NextResponse.json({ error: result.error.message }, { status: 500 });
  }

  return NextResponse.json({ imported: standards.length });
}
