import { NextResponse } from "next/server";

// This is a simple Next.js API Route Handler.
// When someone sends a GET request to /api/health, this function runs on the server
// and returns a JSON response telling us the server is working.
export async function GET() {
  return NextResponse.json({
    status: "ok",
    message: "E-Commerce API is running",
  });
}
