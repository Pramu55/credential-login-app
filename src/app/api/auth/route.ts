import { NextResponse } from "next/server";
import { mockUser } from "@/lib/auth";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  if (email === mockUser.email && password === mockUser.password) {
    return NextResponse.json({
      success: true,
      user: {
        email: mockUser.email,
        role: mockUser.role,
      },
    });
  }

  return NextResponse.json(
    { success: false, message: "Invalid credentials" },
    { status: 401 }
  );
}
