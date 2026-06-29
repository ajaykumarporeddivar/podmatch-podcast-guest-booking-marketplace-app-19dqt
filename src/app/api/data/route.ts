import { NextRequest } from 'next/server'
import { PODCAST_HOSTS, PODCAST_GUESTS } from '@/lib/data'
import { Host, Guest } from '@/lib/types'

// The prompt specified "import main mock arrays and STATS from '@/lib/data'".
// However, the provided src/lib/data.ts snippet does not contain a 'STATS' export.
// As per "PREVIOUSLY GENERATED FILES (21 total — do NOT re-generate these)",
// src/lib/data.ts cannot be modified. Therefore, 'STATS' is omitted from imports and the response.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function GET(): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/data', method: 'GET', ts: Date.now() }))
  try {
    const hosts: Host[] = PODCAST_HOSTS
    const guests: Guest[] = PODCAST_GUESTS

    return new Response(
      JSON.stringify({
        ok: true,
        data: {
          hosts: hosts,
          guests: guests,
        },
        totals: {
          hosts: hosts.length,
          guests: guests.length,
        },
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  } catch (e: unknown) {
    const error = String(e)
    console.error(JSON.stringify({ route: '/api/data', error: error, ts: Date.now() }))
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to retrieve data: ' + error }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  }
}

export async function POST(req: NextRequest): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/data', method: 'POST', ts: Date.now() }))
  try {
    const body = await req.json()
    return new Response(
      JSON.stringify({
        ok: true,
        message: 'Demo mode — data not persisted',
        received: body,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  } catch (e: unknown) {
    const error = String(e)
    console.error(JSON.stringify({ route: '/api/data', error: error, ts: Date.now() }))
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to process POST request: ' + error }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders },
      }
    )
  }
}

export async function OPTIONS(): Promise<Response> {
  return new Response(null, { status: 200, headers: corsHeaders })
}