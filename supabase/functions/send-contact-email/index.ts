import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const record = payload.record;
    const apiKey = Deno.env.get("RESEND_API_KEY");

    if (!apiKey) {
      console.error("RESEND_API_KEY is missing.");
      return new Response(JSON.stringify({ error: "RESEND_API_KEY is missing" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (!record?.name || !record?.phone) {
      return new Response(JSON.stringify({ error: "Invalid contact submission payload" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Stellar Chess Academy <onboarding@resend.dev>",
        to: ["stellarchessacademy@gmail.com"],
        subject: "New contact form submission",
        html: `
          <p><strong>Name:</strong> ${record.name}</p>
          <p><strong>Email:</strong> ${record.email ?? "-"}</p>
          <p><strong>Phone:</strong> ${record.phone ?? "-"}</p>
          <p><strong>Message:</strong> ${record.message ?? "-"}</p>
        `
      })
    });

    const result = await res.text();

    if (!res.ok) {
      console.error("Resend error:", result);
      return new Response(JSON.stringify({ error: result }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    console.log("Contact email sent:", result);
    return new Response(JSON.stringify({ success: true, result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Function error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
});
