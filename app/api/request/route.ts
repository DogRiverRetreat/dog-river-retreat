/**
 * Receives the stay request form and passes it to the "Dog River Bookings"
 * Google Apps Script, which adds a row to the Requests tab, emails the
 * retreat and sends the client a confirmation.
 *
 * Needs two environment variables (set in Vercel):
 *   REQUEST_WEBHOOK_URL  the Apps Script web app URL (ends in /exec)
 *   REQUEST_SECRET       the shared key the script checks
 */

const fields = [
  "service",
  "dates",
  "name",
  "phone",
  "email",
  "dog",
  "breed",
  "count",
  "neighborhood",
  "town",
  "notes",
  "page",
] as const;

export async function POST(request: Request) {
  const url = process.env.REQUEST_WEBHOOK_URL;
  const secret = process.env.REQUEST_SECRET;
  if (!url || !secret) {
    return Response.json({ ok: false, error: "not configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad request" }, { status: 400 });
  }

  // Hidden "website" field: people never see it, spam bots fill it in.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const data: Record<string, string> = {};
  for (const key of fields) {
    data[key] = String(body[key] ?? "").trim().slice(0, 2000);
  }
  if (!data.name || !data.phone || !data.dog || !data.dates) {
    return Response.json({ ok: false, error: "missing fields" }, { status: 400 });
  }

  try {
    // Apps Script answers a POST with a redirect; fetch follows it with a GET,
    // which is what Google expects.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, secret }),
      cache: "no-store",
    });
    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!result?.ok) throw new Error("script did not accept the request");
  } catch (error) {
    console.error("Request form forward failed", error);
    return Response.json({ ok: false, error: "send failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
