import { NextResponse } from 'next/server';
import { openai } from '@/lib/openai';

export async function POST(request: Request) {
  const body = (await request.json()) as {
    standardTitle?: string;
    standardDescription?: string;
    agencyContext?: string;
  };

  if (!body.standardTitle || !body.standardDescription) {
    return NextResponse.json({ error: 'standardTitle and standardDescription are required.' }, { status: 400 });
  }

  const completion = await openai.responses.create({
    model: 'gpt-4.1-mini',
    input: `Create a law-enforcement policy section for the standard "${body.standardTitle}". Standard details: ${body.standardDescription}. Agency context: ${body.agencyContext ?? 'Not provided'}. Include responsibilities, procedures, and documentation evidence.`
  });

  return NextResponse.json({
    policy: completion.output_text
  });
}
