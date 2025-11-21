export async function errorHandler(ctx, next) {
  try {
    await next();
  } catch (err) {
    ctx.response.status = err.status || 500;
    ctx.response.body = { message: err.message || "Internal server error" };
  }
}
