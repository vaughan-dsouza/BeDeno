import { AuthService } from "../services/auth.service.ts";
import { setCookie, getCookies, deleteCookie } from "../../deps.ts";

export class AuthController {
  static async login(ctx) {
    const { name, password } = await ctx.request.body({ type: "json" }).value;
    const result = await AuthService.login(name, password);
    if (!result) {
      ctx.response.status = 401;
      ctx.response.body = { message: "Unauthorized" };
      return;
    }
    setCookie(ctx.response.headers, {
      name: "accessToken",
      value: result.accessToken,
      httpOnly: true,
      maxAge: 60 * 60,
      sameSite: "strict",
    });
    setCookie(ctx.response.headers, {
      name: "refreshToken",
      value: result.refreshToken,
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60,
      sameSite: "lax",
    });

    ctx.response.status = 201;
    ctx.response.body = { message: "Logged in", user: { id: result.user.id, name: result.user.name } };
  }

  static async refresh(ctx) {
    const cookies = getCookies(ctx.request.headers);
    const oldRefreshToken = cookies.refreshToken;
    if (!oldRefreshToken) {
      ctx.response.status = 401;
      ctx.response.body = { message: "No refresh token" };
      return;
    }
    const tokens = await AuthService.refresh(oldRefreshToken);
    if (!tokens) {
      ctx.response.status = 403;
      ctx.response.body = { message: "Invalid refresh token" };
      return;
    }
    setCookie(ctx.response.headers, {
      name: "accessToken",
      value: tokens.newAccessToken,
      httpOnly: true,
      maxAge: 60 * 60,
      sameSite: "strict",
    });
    setCookie(ctx.response.headers, {
      name: "refreshToken",
      value: tokens.newRefreshToken,
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60,
      sameSite: "lax",
    });
    ctx.response.body = { message: "Token refreshed" };
  }

  static async logout(ctx) {
    const cookies = getCookies(ctx.request.headers);
    const refreshToken = cookies.refreshToken;
    if (refreshToken) {
      await AuthService.logout(refreshToken);
    }
    deleteCookie(ctx.response.headers, "accessToken");
    deleteCookie(ctx.response.headers, "refreshToken");
    ctx.response.body = { message: "Logged out" };
  }
}
