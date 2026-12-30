import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();

    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(
        "http://127.0.0.1:3000/"
      );
    }
  }

  return NextResponse.redirect(
    "http://127.0.0.1:3000/login?error=auth"
  );
}