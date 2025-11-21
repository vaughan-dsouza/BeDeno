const dbFile = "./src/db/db.json";

export class PostService {
  static async getPostsByUser(username) {
    const text = await Deno.readTextFile(dbFile);
    const posts = JSON.parse(text).posts || [];
    return posts.filter(post => post.username === username);
  }

  static async createPost(post) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    db.posts.push(post);
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));
    return post;
  }

  static async updatePost(id, title) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    const idx = db.posts.findIndex(post => post.id === id);
    if (idx === -1) return null;
    db.posts[idx].title = title;
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));
    return db.posts[idx];
  }

  static async deletePost(id) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    db.posts = db.posts.filter(post => post.id !== id);
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));
  }

  static async getAllPosts() {
    const text = await Deno.readTextFile(dbFile);
    return JSON.parse(text).posts || [];
  }
}
