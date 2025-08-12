'use client';
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState('');
  const [log, setLog] = useState<string[]>([]);

  async function ping() {
    const res = await fetch('/api/ping', { method: 'GET' });
    const data = await res.json();
    setLog(l => [...l, `Ping: ${data.status}`]);
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setLog(l => [...l, `You: ${input}`]);
    const res = await fetch('/api/echo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: input }) });
    const data = await res.json();
    setLog(l => [...l, `Interviewer: ${data.reply}`]);
    setInput('');
  }

  return (
    <main style={{maxWidth: 780, margin: '40px auto', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <h1>Life Board System — Starter</h1>
      <p style={{opacity: 0.8}}>This is a minimal prototype shell. Use the form below to try the echo API or click Ping.</p>
      <div style={{display:'flex', gap: 8, margin: '16px 0'}}>
        <button onClick={ping}>Ping API</button>
      </div>
      <div style={{border:'1px solid #eee', borderRadius: 8, padding: 12, minHeight: 180, marginBottom: 8}}>
        {log.length ? log.map((line, idx) => <div key={idx} style={{margin:'6px 0'}}>{line}</div>) : <em>No messages yet.</em>}
      </div>
      <form onSubmit={send} style={{display:'flex', gap: 8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} placeholder="Say hello…" style={{flex:1, padding:8}}/>
        <button type="submit">Send</button>
      </form>
      <hr style={{margin:'24px 0'}}/>
      <p>
        Next steps: wire the chat to the orchestrator in <code>server/orchestrator.ts</code> and the tracker in <code>server/tracker.ts</code>,
        then replace the /api/echo route to call OpenAI with your prompts in <code>/prompts</code>.
      </p>
    </main>
  );
}
