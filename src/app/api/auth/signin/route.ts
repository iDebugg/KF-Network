// src/app/api/auth/signin/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    const base = process.env.EXTERNAL_API_BASE_URL;
    if (!base) {
      return NextResponse.json({ message: "EXTERNAL_API_BASE_URL is not set" }, { status: 500 });
    }

  
    const upstream = await fetch(`${base}/user/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email: String(email).trim(), password: String(password) }),
      cache: "no-store",
    });

    const raw = await upstream.text();
    let data: any;
    try { data = JSON.parse(raw); } catch { data = { message: raw }; }

    if (!upstream.ok) {
      return NextResponse.json({ message: data?.message || "Login failed" }, { status: upstream.status });
    }

 
    const token = data?.token ?? data?.accessToken ?? data?.data?.token ?? null;
    if (!token) return NextResponse.json({ message: "No token from upstream" }, { status: 502 });

    return NextResponse.json({
      ok: true,
      token,                
      user: data?.user ?? null,
      message: data?.message ?? "Signed in",
    });
  } catch {
    return NextResponse.json({ message: "Server error while logging in" }, { status: 500 });
  }
}


export async function GET() {
  return NextResponse.json({ ok: true, route: "/api/auth/signin" });
}
