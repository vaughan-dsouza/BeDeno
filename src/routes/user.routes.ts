import { Router } from "../../deps.ts";
import { UserController } from "../controllers/user.controller.ts";
const userRouter = new Router();

userRouter
  .get("/users", UserController.getUsers)
  .post("/users", UserController.createUser);

export default userRouter;
