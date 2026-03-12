import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import pdf from 'pdf-parse';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    const extension = file.name.split('.').pop()?.toLowerCase();
    if (!extension || !['pdf', 'docx'].includes(extension)) {
      return NextResponse.json({ error: 'Only PDF and DOCX are supported.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const extractedText = extension === 'pdf' ? (await pdf(buffer)).text : 'DOCX text extraction placeholder';
    const storagePath = `policies/${randomUUID()}-${file.name}`;

    const uploadResult = await supabase.storage.from('policies').upload(storagePath, buffer, {
      contentType: file.type,
      upsert: true
    });

    if (uploadResult.error) {
      return NextResponse.json({ error: uploadResult.error.message }, { status: 500 });
    }

    const insert = await supabase.from('agency_policies').insert({
      file_name: file.name,
      storage_path: storagePath,
      extracted_text: extractedText
    });

    if (insert.error) {
      return NextResponse.json({ error: insert.error.message }, { status: 500 });
    }

    return NextResponse.json({ message: 'Policy uploaded and stored successfully.' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown upload error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
