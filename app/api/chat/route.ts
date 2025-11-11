import OpenAI from 'openai'
import { NextRequest } from 'next/server'
export const runtime = 'edge'


const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })


export async function POST(req: NextRequest) {
try {
const body = await req.json()
const { messages } = body as { messages: { role: 'user'|'assistant'|'system'; text?: string; content?: string }[] }


const chatMessages = [
{
role: 'system',
content:
process.env.OPENAI_SYSTEM_PROMPT ||
'Du bist LindGPT, ein freundlicher Lerncoach für die 5. Klasse. Erkläre kindgerecht, in kleinen Schritten und mit kurzen Beispielen. Sprich klar und motivierend. Verwende deutsche Sprache.',
},
...messages.map((m) => ({ role: m.role, content: m.text || m.content || '' })),
] as any[]


const model = process.env.OPENAI_MODEL || 'gpt-4o-mini'


if (!process.env.USE_CHAT_COMPLETIONS) {
const r = await client.responses.create({ model, input: chatMessages, temperature: 0.7 })
const reply = (r as any).output_text || (r as any).output?.[0]?.content?.[0]?.text || 'Entschuldige, da ging etwas schief.'
return new Response(JSON.stringify({ reply }), { status: 200, headers: { 'Content-Type': 'application/json' } })
} else {
const r = await client.chat.completions.create({ model, messages: chatMessages as any, temperature: 0.7 })
const reply = r.choices?.[0]?.message?.content || 'Entschuldige, da ging etwas schief.'
return new Response(JSON.stringify({ reply }), { status: 200, headers: { 'Content-Type': 'application/json' } })
}
} catch (e: any) {
return new Response(JSON.stringify({ error: e?.message || 'Serverfehler' }), { status: 500 })
}
}