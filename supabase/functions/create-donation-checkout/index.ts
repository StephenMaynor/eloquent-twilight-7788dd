import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Map donation amounts to Stripe price IDs
const PRICE_MAP: Record<number, string> = {
  25: "price_1T61xR2Q5tsqwXc4xslnni3F",
  50: "price_1T61xd2Q5tsqwXc4bAK4lGf0",
  100: "price_1T61xq2Q5tsqwXc4iEP98ILR",
  250: "price_1T61y22Q5tsqwXc4BUsxNofC",
  500: "price_1T61yF2Q5tsqwXc41ctUQToQ",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, donor_name, email } = await req.json();

    const numAmount = Number(amount);
    if (!numAmount || numAmount < 1 || numAmount > 100000 || !Number.isFinite(numAmount)) {
      throw new Error("Donation amount must be between $1 and $100,000");
    }
    if (!donor_name || typeof donor_name !== "string" || donor_name.trim().length === 0 || donor_name.length > 100) {
      throw new Error("Valid donor name is required (max 100 characters)");
    }
    if (!email || typeof email !== "string" || !email.includes("@") || email.length > 255) {
      throw new Error("Valid email is required");
    }

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    // Check for existing Stripe customer
    const customers = await stripe.customers.list({ email, limit: 1 });
    let customerId: string | undefined;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
    }

    // Use preset price if available, otherwise use price_data for custom amounts
    const roundedAmount = Math.round(numAmount);
    const lineItem = PRICE_MAP[roundedAmount]
      ? { price: PRICE_MAP[roundedAmount], quantity: 1 }
      : {
          price_data: {
            currency: "usd",
            product_data: { name: `Donation - $${roundedAmount}` },
            unit_amount: roundedAmount * 100,
          },
          quantity: 1,
        };

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : email,
      line_items: [lineItem],
      mode: "payment",
      success_url: `${req.headers.get("origin")}/donate?success=true`,
      cancel_url: `${req.headers.get("origin")}/donate?canceled=true`,
      metadata: { donor_name, email, amount: String(roundedAmount) },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
