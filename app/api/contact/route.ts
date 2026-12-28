const inbox = "cd.jeko.co@gmail.com";
// Resend's shared sender delivers only to the Resend account's own address, so
// that account must use the inbox above. Set CONTACT_FROM after verifying a domain.
const defaultSender = "JEKO Website <onboarding@resend.dev>";

const limits = {
  name: 120,
  company: 160,
  email: 254,
  industry: 80,
  note: 4000,
} as const;
type Field = keyof typeof limits;

export async function POST(request: Request) {
  let input: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("Not an object");
    input = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that only bots fill in. Answer as if it worked.
  if (input.website) return Response.json({ ok: true });

  const read = (field: Field) => {
    const value = input[field];
    return typeof value === "string"
      ? value.trim().slice(0, limits[field])
      : "";
  };
  const oneLine = (field: Field) => read(field).replace(/\s+/g, " ");

  const email = read("email");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return Response.json({ error: "Sending is unavailable." }, { status: 503 });
  }

  const name = oneLine("name");
  const company = oneLine("company");
  const text = [
    `Name: ${name || "-"}`,
    `Company or organization: ${company || "-"}`,
    `Email: ${email}`,
    `Industry: ${oneLine("industry") || "-"}`,
    "",
    read("note") || "No extra note.",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || defaultSender,
        to: [inbox],
        reply_to: email,
        subject: `New website inquiry: ${company || name || email}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error(
        "Contact form: Resend answered",
        response.status,
        await response.text(),
      );
      return Response.json({ error: "Sending failed." }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
    return Response.json({ error: "Sending failed." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
