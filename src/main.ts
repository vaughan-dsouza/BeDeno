import { Application } from "../deps.ts";
import userRouter from "./routes/user.routes.ts";
import { errorHandler } from "./middleware/error.middleware.ts";

const app = new Application();
app.use(errorHandler);
app.use(userRouter.routes());
app.use(userRouter.allowedMethods());

console.log("Server running on port 4000");
await app.listen({ port: 4000 });
