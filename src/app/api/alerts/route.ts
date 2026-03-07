import { NextResponse } from "next/server";
import { sql } from "@/lib/database";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      locale?: string;
      source?: string;
    };

    const email = body.email?.trim().toLowerCase();

    if (!email || !emailPattern.test(email)) {
      return NextResponse.json(
        { message: "Geçerli bir e-posta adresi girmen gerekiyor." },
        { status: 400 },
      );
    }

    await sql`
      INSERT INTO alert_subscribers (email, locale, source)
      VALUES (
        ${email},
        ${body.locale?.trim() || "tr"},
        ${body.source?.trim() || "homepage"}
      )
      ON CONFLICT (email) DO UPDATE SET
        locale = EXCLUDED.locale,
        source = EXCLUDED.source
    `;

    return NextResponse.json({
      ok: true,
      message: "Kaydın alındı. İlk güçlü rota sinyali geldiğinde haber vereceğiz.",
    });
  } catch {
    return NextResponse.json(
      { message: "Kayıt sırasında beklenmeyen bir hata oluştu." },
      { status: 500 },
    );
  }
}
