import { Router } from "../../deps.ts";
import { AuthController } from "../controllers/auth.controller.ts";
import { authenticateToken } from "../middleware/auth.middleware.ts";

const authRouter = new Router();

authRouter
  .post("/users/login", AuthController.login)
  .post("/refresh", AuthController.refresh)
  .post("/logout", authenticateToken, AuthController.logout);

export default authRouter;
