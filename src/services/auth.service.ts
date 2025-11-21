import { hash, compare } from "../../deps.ts";
import { generateAccessToken, generateRefreshToken } from "../utils/token.ts";

const dbFile = "./src/db/db.json";

export class AuthService {
  static async login(name, password) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    const user = db.users.find(u => u.name === name);
    if (!user) return null;

    const passwordMatch = await compare(password, user.password);
    if (!passwordMatch) return null;

    const accessToken = await generateAccessToken(user);
    const refreshToken = await generateRefreshToken(user);

    db.tokens = db.tokens.filter(t => t.user !== user.name); // Remove old refresh tokens for the user
    db.tokens.push({ token: refreshToken, user: user.name });
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));

    return { user, accessToken, refreshToken };
  }

  static async refresh(oldToken) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);

    const storedToken = db.tokens.find(t => t.token === oldToken);
    if (!storedToken) return null;

    // Verify old token
    try {
      const payload = await verify(oldToken, Deno.env.get("REFRESH_TOKEN_SECRET"), "HS256");
      const user = db.users.find(u => u.name === payload.name);
      if (!user) return null;

      // Remove old token (rotation)
      db.tokens = db.tokens.filter(t => t.token !== oldToken);

      // Create new refresh token
      const newRefreshToken = await generateRefreshToken(user);
      db.tokens.push({ token: newRefreshToken, user: user.name });
      await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));

      const newAccessToken = await generateAccessToken(user);
      return { newAccessToken, newRefreshToken };
    } catch {
      return null;
    }
  }

  static async logout(token) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    db.tokens = db.tokens.filter(t => t.token !== token);
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));
  }
}
