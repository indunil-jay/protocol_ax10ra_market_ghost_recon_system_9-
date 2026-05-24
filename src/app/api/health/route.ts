import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: Date.now(),
      version: process.env.npm_package_version ?? "unknown",
    },
    { status: 200 }
  );
}
