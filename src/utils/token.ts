import { create, verify, getNumericDate } from "../../deps.ts";
import { env } from "../config/env.ts";

export async function generateAccessToken(user) {
  return await create({ alg: "HS256", typ: "JWT" }, {
    name: user.name,
    role: user.role,
    exp: getNumericDate(60 * 60)
  }, env.ACCESS_TOKEN_SECRET);
}

export async function generateRefreshToken(user) {
  return await create({ alg: "HS256", typ: "JWT" }, {
    name: user.name,
    role: user.role,
    type: "refresh",
    exp: getNumericDate(7 * 24 * 60 * 60),
    id: crypto.randomUUID()
  }, env.REFRESH_TOKEN_SECRET);
}
