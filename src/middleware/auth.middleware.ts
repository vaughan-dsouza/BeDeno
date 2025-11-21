import { verify } from "../../deps.ts";
import { env } from "../config/env.ts";
import { getCookies } from "../../deps.ts";

export async function authenticateToken(ctx, next) {
  const cookies = getCookies(ctx.request.headers);
  const token = cookies.accessToken;
  if (!token) {
    ctx.response.status = 401;
    ctx.response.body = { message: "No token provided" };
    return;
  }
  try {
    const user = await verify(token, env.ACCESS_TOKEN_SECRET, "HS256");
    ctx.state.user = user;
    await next();
  } catch {
    ctx.response.status = 403;
    ctx.response.body = { message: "Invalid or expired token" };
  }
}
