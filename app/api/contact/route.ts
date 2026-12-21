import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  interest?: string;
  message?: string;
}

export async function POST(request: Request) {
  const apiKey = process.env.API_SECRET_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { success: false, error: "Server contact key is not configured." },
      { status: 500 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const interest = body.interest?.trim() ?? "General Inquiry";
  const message = body.message?.trim() ?? "";

  if (name.length < 2) {
    return NextResponse.json(
      { success: false, error: "Please provide your full name." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { success: false, error: "Please enter at least 10 characters in your message." },
      { status: 400 }
    );
  }

  try {
    const upstreamRes = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: apiKey,
        subject: `New Project Inquiry: ${interest}`,
        from_name: name,
        name,
        email,
        company: company || "Not provided",
        interest,
        message,
      }),
    });

    const rawText = await upstreamRes.text();
    let result: { success?: boolean; message?: string } = {};
    try {
      result = JSON.parse(rawText) as { success?: boolean; message?: string };
    } catch {
      return NextResponse.json(
        {
          success: false,
          error:
            "Form provider rejected server-side request. Please submit from the browser form.",
        },
        { status: upstreamRes.status >= 400 ? upstreamRes.status : 502 }
      );
    }

    if (!upstreamRes.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.message || "Unable to send message right now.",
        },
        { status: upstreamRes.status >= 400 ? upstreamRes.status : 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been sent successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Network error while sending your message. Please try again.",
      },
      { status: 502 }
    );
  }
}
