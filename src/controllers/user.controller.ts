import { UserService } from "../services/user.service.ts";
export class UserController {
  static async getUsers(ctx) {
    ctx.response.body = await UserService.getAll();
  }
  static async createUser(ctx) {
    const body = await ctx.request.body({ type: "json" }).value;
    const user = await UserService.create(body);
    ctx.response.status = 201;
    ctx.response.body = user;
  }
}
