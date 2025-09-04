import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const base = process.env.EXTERNAL_API_BASE_URL;
  if (!base) {
    return NextResponse.json(
      { message: "EXTERNAL_API_BASE_URL is not set" },
      { status: 500 }
    );
  }

  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  // Change this path if your upstream is different (e.g. /user/me)
  const upstream = await fetch(`${base}/user/me`, {
    method: "GET",
    headers: { Accept: "application/json", Authorization: auth },
    cache: "no-store",
  });

  const raw = await upstream.text();
  let data: any; try { data = raw ? JSON.parse(raw) : {}; } catch { data = { message: raw }; }

  if (!upstream.ok) {
    return NextResponse.json(
      { message: data?.message || `Upstream error (${upstream.status})` },
      { status: upstream.status }
    );
  }

  const user = data?.user ?? data?.data ?? data;
  return NextResponse.json({ ok: true, user });
}
