import { sign, verify } from "hono/jwt";

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  exp: number;
  [key: string]: unknown;
}

export async function signAdminToken(
  payload: Omit<JwtPayload, "exp">,
  secret: string,
  expiresInSeconds = 60 * 60 * 24 * 7
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  return sign({ ...payload, exp }, secret, "HS256");
}

export async function verifyAdminToken(
  token: string,
  secret: string
): Promise<JwtPayload> {
  const decoded = await verify(token, secret, "HS256");
  return decoded as unknown as JwtPayload;
}
