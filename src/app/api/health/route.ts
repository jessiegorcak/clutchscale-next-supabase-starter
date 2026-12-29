import { NextResponse } from "next/server";
export async function GET() {
  return NextResponse.json({ ok: true, status: "healthy", stack: "nextjs-supabase-vercel", database: process.env.NEXT_PUBLIC_SUPABASE_URL ? "ready" : "unconfigured", timestamp: new Date().toISOString() });
}
