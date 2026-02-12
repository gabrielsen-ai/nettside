import "jsr:@supabase/functions-js/edge-runtime.d.ts"

const STRIPE_SECRET_KEY = Deno.env.get("STRIPE_SECRET_KEY")!

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}

// Server-side price map — source of truth for Stripe charges (NOK øre)
const PACKAGES: Record<string, {
  name: string
  oneTime: number   // NOK
  monthly: number   // NOK
  description: string
}> = {
  basis: {
    name: "Basis",
    oneTime: 5000,
    monthly: 500,
    description: "En enkel nettside som gjør deg synlig på nett.",
  },
  vekst: {
    name: "Vekst",
    oneTime: 8000,
    monthly: 700,
    description: "En nettside som jobber for deg over tid.",
  },
  premium: {
    name: "Premium",
    oneTime: 15000,
    monthly: 1000,
    description: "Vi tar ansvar for at nettsiden din skaper vekst.",
  },
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders })
  }

  try {
    const { packageId } = await req.json()

    const pkg = PACKAGES[packageId]
    if (!pkg) {
      return new Response(
        JSON.stringify({ error: "Ugyldig pakke" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    }

    // Determine origin for redirect URLs
    const origin = req.headers.get("origin") || "http://localhost:5173"

    const body = {
      mode: "subscription",
      locale: "nb",
      currency: "nok",
      success_url: `${origin}/?betaling=vellykket`,
      cancel_url: `${origin}/?betaling=avbrutt`,
      line_items: [
        {
          price_data: {
            currency: "nok",
            product_data: {
              name: `${pkg.name} — Oppstart`,
              description: pkg.description,
            },
            unit_amount: pkg.oneTime * 100, // NOK to øre
          },
          quantity: 1,
        },
        {
          price_data: {
            currency: "nok",
            product_data: {
              name: `${pkg.name} — Månedlig`,
              description: `Drift og vedlikehold for ${pkg.name}-pakken`,
            },
            unit_amount: pkg.monthly * 100, // NOK to øre
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
    }

    // Create Stripe Checkout Session via REST API
    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${STRIPE_SECRET_KEY}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: encodeStripeBody(body),
    })

    const session = await stripeRes.json()

    if (!stripeRes.ok) {
      console.error("Stripe error:", session)
      return new Response(
        JSON.stringify({ error: session.error?.message || "Stripe-feil" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      )
    }

    return new Response(
      JSON.stringify({ url: session.url }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  } catch (error) {
    console.error("Edge function error:", error)
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    )
  }
})

/**
 * Encode a nested object into Stripe's expected x-www-form-urlencoded format.
 * Stripe uses bracket notation for nested params, e.g. line_items[0][price_data][currency]=nok
 */
function encodeStripeBody(data: Record<string, unknown>, prefix = ""): string {
  const parts: string[] = []

  for (const [key, value] of Object.entries(data)) {
    const fullKey = prefix ? `${prefix}[${key}]` : key

    if (Array.isArray(value)) {
      value.forEach((item, i) => {
        if (typeof item === "object" && item !== null) {
          parts.push(encodeStripeBody(item as Record<string, unknown>, `${fullKey}[${i}]`))
        } else {
          parts.push(`${encodeURIComponent(`${fullKey}[${i}]`)}=${encodeURIComponent(String(item))}`)
        }
      })
    } else if (typeof value === "object" && value !== null) {
      parts.push(encodeStripeBody(value as Record<string, unknown>, fullKey))
    } else {
      parts.push(`${encodeURIComponent(fullKey)}=${encodeURIComponent(String(value))}`)
    }
  }

  return parts.filter(Boolean).join("&")
}
