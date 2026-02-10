import "jsr:@supabase/functions-js/edge-runtime.d.ts"

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")!
const NOTIFICATION_EMAIL = Deno.env.get("NOTIFICATION_EMAIL")!

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { bedriftsnavn, hvorfor, pakke, navn, telefon, epost } = await req.json()

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Gabrielsen AI <onboarding@resend.dev>",
        to: [NOTIFICATION_EMAIL],
        subject: `Ny vurdering: ${bedriftsnavn}`,
        html: `
          <h2>Ny forespørsel om gratis vurdering</h2>
          <table style="border-collapse:collapse;width:100%;max-width:500px;">
            <tr><td style="padding:8px;font-weight:bold;">Bedrift</td><td style="padding:8px;">${bedriftsnavn}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">Hvorfor</td><td style="padding:8px;">${hvorfor}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Pakke</td><td style="padding:8px;">${pakke || 'Ikke valgt'}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">Navn</td><td style="padding:8px;">${navn}</td></tr>
            <tr><td style="padding:8px;font-weight:bold;">Telefon</td><td style="padding:8px;">${telefon}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:8px;font-weight:bold;">E-post</td><td style="padding:8px;">${epost}</td></tr>
          </table>
        `,
      }),
    })

    const data = await res.json()

    return new Response(JSON.stringify(data), {
      status: res.ok ? 200 : 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    })
  }
})
