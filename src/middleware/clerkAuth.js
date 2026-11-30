import { clerkClient, getAuth } from "@clerk/express";

export function createRequireAdmin({
  readAuth = getAuth,
  getUser = (userId) => clerkClient.users.getUser(userId),
} = {}) {
  return async function requireAdmin(req, res, next) {
    const { isAuthenticated, userId } = readAuth(req);

    if (!isAuthenticated || !userId) {
      return res.status(401).json({ error: "Autenticação necessária." });
    }

    try {
      const user = await getUser(userId);

      if (user.publicMetadata?.role !== "admin") {
        return res.status(403).json({ error: "Acesso restrito a administradores." });
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export const requireAdmin = createRequireAdmin();
