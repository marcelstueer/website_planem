import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

const ALLOWED = ['https://planem.de', 'https://www.planem.de', 'https://planem.lovable.app']
const cors = (origin: string | null) => ({
  'Access-Control-Allow-Origin': origin && (ALLOWED.includes(origin) || origin.endsWith('.lovable.app') || origin.startsWith('http://localhost')) ? origin : 'https://planem.de',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
})

const Body = z.object({ id: z.string().uuid() })

export const Route = createFileRoute('/api/public/contact-notify')({
  server: {
    handlers: {
      OPTIONS: ({ request }) => new Response(null, { status: 204, headers: cors(request.headers.get('origin')) }),
      POST: async ({ request }) => {
        const headers = cors(request.headers.get('origin'))
        const parsed = Body.safeParse(await request.json().catch(() => null))
        if (!parsed.success) return new Response('Bad request', { status: 400, headers })

        // Each stored request can trigger its notification exactly once: the claim below is
        // atomic, so a caller who knows a submission ID cannot resend it.
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
        const since = new Date(Date.now() - 10 * 60 * 1000).toISOString()
        const { data: r } = await supabaseAdmin
          .from('contact_requests')
          .update({ notified_at: new Date().toISOString() })
          .eq('id', parsed.data.id)
          .is('notified_at', null)
          .gte('created_at', since)
          .select('id, name, email, phone, organization, message, lead_source')
          .maybeSingle()
        if (!r) return new Response('Not found', { status: 404, headers })

        const lines = String(r.message ?? '').split('\n')
        const pick = (p: string) => lines.find((l) => l.startsWith(p))?.slice(p.length).trim()
        const restFrom = (p: string) => {
          const i = lines.findIndex((l) => l.startsWith(p))
          return i < 0 ? undefined : [lines[i]!.slice(p.length), ...lines.slice(i + 1)].join('\n').trim()
        }
        const { sendTemplateEmail } = await import('@/lib/email-templates/send-email')
        try {
          await sendTemplateEmail('contact-notification', 'info@planem.de', {
            idempotencyKey: `contact-notification-${r.id}`,
            replyTo: r.email,
            templateData: {
              segment: pick('Gruppe:'),
              goals: pick('Ziele:'),
              stage: pick('Projektstadium:'),
              name: r.name,
              organization: r.organization,
              email: r.email,
              phone: r.phone,
              message: restFrom('Anliegen:') ?? restFrom('Besonderheiten:') ?? (lines.length === 1 ? r.message : undefined),
              source: r.lead_source,
            },
          })
        } catch (e) {
          console.error('contact notify failed', e)
          // Release the claim so the notification can be retried.
          await supabaseAdmin.from('contact_requests').update({ notified_at: null }).eq('id', r.id)
          return new Response('Send failed', { status: 502, headers })
        }
        return new Response('ok', { headers })
      },
    },
  },
})
