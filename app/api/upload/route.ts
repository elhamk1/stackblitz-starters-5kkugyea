import OpenAIUpload from 'openai'
export const runtime = 'nodejs'


export async function POST(req: Request) {
try {
const form = await (req as any).formData()
const files = form.getAll('files') as File[]
if (!files?.length) return new Response(JSON.stringify({ ok: false, error: 'Keine Dateien' }), { status: 400 })


const client = new OpenAIUpload({ apiKey: process.env.OPENAI_API_KEY })


const results: any[] = []
for (const file of files) {
const type = file.type || ''
if (type === 'application/pdf') {
const buf = Buffer.from(await file.arrayBuffer())
const pdfParse = (await import('pdf-parse')).default
const parsed = await pdfParse(buf)
results.push({ name: file.name, kind: 'pdf', text: parsed.text.slice(0, 5000) })
} else if (type.startsWith('audio/')) {
let transcriptText = ''
try {
const resp = await (client as any).audio.transcriptions.create({ model: 'gpt-4o-mini-transcribe', file: file as any })
transcriptText = (resp as any).text || JSON.stringify(resp)
} catch {
const resp2 = await (client as any).audio.transcriptions.create({ model: 'whisper-1', file: file as any })
transcriptText = (resp2 as any).text || JSON.stringify(resp2)
}
results.push({ name: file.name, kind: 'audio', text: transcriptText.slice(0, 5000) })
} else {
results.push({ name: file.name, kind: 'unknown' })
}
}


return new Response(JSON.stringify({ ok: true, results }), { status: 200, headers: { 'Content-Type': 'application/json' } })
} catch (e: any) {
return new Response(JSON.stringify({ ok: false, error: e?.message || 'Upload-Fehler' }), { status: 500 })
}
}