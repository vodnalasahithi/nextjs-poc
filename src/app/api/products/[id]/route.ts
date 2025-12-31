
import { NextResponse } from "next/server";

type Params = { params: { id: string } };

export async function GET(_req: Request, { params }: Params) {
  const res = await fetch(`https://dummyjson.com/products/${params.id}`, { cache: "no-store" });

  if (!res.ok) {
    return NextResponse.json({ error: "Not Found" }, { status: res.status });
  }

  const data = await res.json();
  return NextResponse.json(data);
}
