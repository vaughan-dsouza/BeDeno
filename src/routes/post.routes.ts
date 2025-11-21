import { Router } from "../../deps.ts";
import { PostController } from "../controllers/post.controller.ts";
import { authenticateToken } from "../middleware/auth.middleware.ts";
import { authorizeRoles } from "../middleware/role.middleware.ts";

const postRouter = new Router();

postRouter
  .get("/posts", authenticateToken, PostController.getPosts)
  .post("/posts", authenticateToken, authorizeRoles("admin"), PostController.createPost)
  .put("/posts/:id", authenticateToken, authorizeRoles("admin"), PostController.updatePost)
  .delete("/posts/:id", authenticateToken, authorizeRoles("admin"), PostController.deletePost);

export default postRouter;
