import { timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/**
 * Protects admin API routes with HTTP Basic Auth.
 * Credentials: ADMIN_EMAIL + ADMIN_PASSWORD_HASH (bcrypt hash of the password).
 */
export async function requireAdmin(
  request: Request
): Promise<{ ok: true } | { ok: false; response: Response }> {
  const header = request.headers.get("authorization");

  if (!header?.startsWith("Basic ")) {
    return {
      ok: false,
      response: new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: {
          "Content-Type": "application/json",
          "WWW-Authenticate": 'Basic realm="Smile Dental Admin"',
        },
      }),
    };
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const passwordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminEmail || !passwordHash) {
    return {
      ok: false,
      response: new Response(
        JSON.stringify({ error: "Admin authentication is not configured" }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      ),
    };
  }

  try {
    const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
    const separator = decoded.indexOf(":");
    if (separator === -1) {
      throw new Error("Invalid credentials format");
    }

    const email = decoded.slice(0, separator);
    const password = decoded.slice(separator + 1);

    const emailOk = safeEqual(email.toLowerCase(), adminEmail.toLowerCase());
    const passwordOk = await bcrypt.compare(password, passwordHash);

    if (!emailOk || !passwordOk) {
      return {
        ok: false,
        response: new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 401,
          headers: {
            "Content-Type": "application/json",
            "WWW-Authenticate": 'Basic realm="Smile Dental Admin"',
          },
        }),
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      response: new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: {
          "Content-Type": "application/json",
          "WWW-Authenticate": 'Basic realm="Smile Dental Admin"',
        },
      }),
    };
  }
}
