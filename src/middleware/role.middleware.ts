export function authorizeRoles(...allowedRoles) {
  return async (ctx, next) => {
    if (!ctx.state.user) {
      ctx.response.status = 401;
      ctx.response.body = { message: "Not authenticated" };
      return;
    }
    if (!allowedRoles.includes(ctx.state.user.role)) {
      ctx.response.status = 403;
      ctx.response.body = { message: "Access denied" };
      return;
    }
    await next();
  };
}
