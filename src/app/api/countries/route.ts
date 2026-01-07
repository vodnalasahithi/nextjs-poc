
import { NextResponse } from "next/server";

const countries = [
  { code: "US", name: "United States" },
  { code: "IN", name: "India" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "JP", name: "Japan" },
  { code: "AU", name: "Australia" },
];

export async function GET() {
  return NextResponse.json(countries);
}
