import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  teamSize?: string;
};

export async function POST(request: Request) {
  const payload = (await request.json()) as LeadPayload;

  if (!payload.name || !payload.email || !payload.company || !payload.teamSize) {
    return NextResponse.json(
      { success: false, message: "Missing required fields" },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: "Lead captured successfully",
    data: {
      ...payload,
      receivedAt: new Date().toISOString(),
    },
  });
}
