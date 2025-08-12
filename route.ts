import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json().catch(()=>({}));
  const text = (body?.text || '').toString();
  // Placeholder: in production, call your orchestrator here and return its reply.
  const reply = text ? `Thanks — tell me more about that.` : 'Hi there — what comes to mind first?';
  return NextResponse.json({ reply });
}
