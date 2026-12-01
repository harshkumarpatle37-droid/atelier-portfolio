import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type Body = { name?: string; email?: string; project?: string; message?: string };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Enter your name.";
  if (!emailRe.test(email)) errors.email = "Enter a valid email address.";
  if (message.length < 10) errors.message = "Tell me a little more, at least 10 characters.";
  if (Object.keys(errors).length) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  // Connect your delivery service here (Resend, Postmark, SendGrid, a webhook...).
  // For now the message is logged on the server.
  console.log("[contact]", { name, email, project: body.project, message });

  return NextResponse.json({ ok: true });
}
