
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("[Survey submission]", data);

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error("Error parsing submission", err);
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
}
