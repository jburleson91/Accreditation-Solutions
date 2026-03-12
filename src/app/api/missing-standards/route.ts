import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  const standards = await supabase.from('calea_standards').select('standard_id,title');
  const mapped = await supabase.from('policy_standard_mappings').select('standard_id');

  if (standards.error) {
    return NextResponse.json({ error: standards.error.message }, { status: 500 });
  }

  if (mapped.error) {
    return NextResponse.json({ error: mapped.error.message }, { status: 500 });
  }

  const mappedIds = new Set((mapped.data ?? []).map((row) => row.standard_id));
  const missing = (standards.data ?? []).filter((standard) => !mappedIds.has(standard.standard_id));

  return NextResponse.json({ missing });
}
