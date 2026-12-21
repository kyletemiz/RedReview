import { z } from 'zod'
import { createReviewAgent } from '../lib/review-agent.js'

const requestSchema = z.object({
  side: z.enum(['received', 'sending']),
  contract: z.string().trim().min(200, 'Paste at least a few clauses (200+ characters).').max(40000, 'Contracts are limited to 40,000 characters.'),
})

const json = (body, status) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

export async function POST(request) {
  let input
  try {
    input = requestSchema.parse(await request.json())
  } catch (error) {
    const message = error instanceof z.ZodError ? error.issues[0]?.message : 'Invalid request body.'
    return json({ error: message }, 400)
  }

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event) => controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'))
      try {
        send({ type: 'status', text: 'Reading the contract' })
        const agent = createReviewAgent({
          side: input.side,
          onLookup: (topic, results) =>
            send({ type: 'lookup', topic, sources: results.map((r) => r.citation) }),
        })
        const result = await agent.generate({
          prompt: `Review this contract.\n\n<contract>\n${input.contract}\n</contract>`,
          abortSignal: request.signal,
        })
        send({ type: 'result', review: result.output })
      } catch (error) {
        console.error('[review] agent failed', error)
        const unavailable = error?.statusCode === 401 || error?.statusCode === 403
        send({
          type: 'error',
          error: unavailable
            ? 'The AI review service is not switched on for this site yet. Please try again later.'
            : 'The review could not be completed. Please try again.',
        })
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: { 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' },
  })
}
