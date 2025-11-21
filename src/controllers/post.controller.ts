import { PostService } from "../services/post.service.ts";
import { paginateList } from "../utils/pagination.ts";

export class PostController {
  static async getPosts(ctx) {
    const { page, limit } = Object.fromEntries(ctx.request.url.searchParams);
    const username = ctx.state.user.name;
    const posts = await PostService.getPostsByUser(username);
    ctx.response.body = paginateList(posts, Number(page) || 1, Number(limit) || 10);
  }

  static async createPost(ctx) {
    const body = await ctx.request.body({ type: "json" }).value;
    if (!body.title || typeof body.title !== "string") {
      ctx.response.status = 400;
      ctx.response.body = { message: "Invalid title" };
      return;
    }
    const post = {
      id: Date.now(),
      title: body.title,
      username: ctx.state.user.name,
    };
    const saved = await PostService.createPost(post);
    ctx.response.status = 201;
    ctx.response.body = saved;
  }

  static async updatePost(ctx) {
    const id = Number(ctx.params.id);
    const body = await ctx.request.body({ type: "json" }).value;
    if (!body.title || typeof body.title !== "string") {
      ctx.response.status = 400;
      ctx.response.body = { message: "Invalid title" };
      return;
    }
    const updated = await PostService.updatePost(id, body.title);
    if (!updated) {
      ctx.response.status = 404;
      ctx.response.body = { message: "Post not found" };
      return;
    }
    ctx.response.body = updated;
  }

  static async deletePost(ctx) {
    const id = Number(ctx.params.id);
    await PostService.deletePost(id);
    ctx.response.status = 200;
    ctx.response.body = { message: "Deleted successfully" };
  }
}
