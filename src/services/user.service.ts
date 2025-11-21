const dbFile = "./src/db/db.json";
export class UserService {
  static async getAll() {
    const text = await Deno.readTextFile(dbFile);
    return JSON.parse(text).users;
  }
  static async create({ name, password, role }) {
    const text = await Deno.readTextFile(dbFile);
    const db = JSON.parse(text);
    const user = { id: Date.now(), name, password, role: role || "user" };
    db.users.push(user);
    await Deno.writeTextFile(dbFile, JSON.stringify(db, null, 2));
    return user;
  }
  static async findByName(name) {
    const text = await Deno.readTextFile(dbFile);
    return JSON.parse(text).users.find(u => u.name === name);
  }
  static async findById(id) {
    const text = await Deno.readTextFile(dbFile);
    return JSON.parse(text).users.find(u => u.id === id);
  }
}
