import express from "express";
import { clerkClient, getAuth } from "@clerk/express";

const router = express.Router();

router.get("/me", async (req, res, next) => {
  const { isAuthenticated, userId } = getAuth(req);

  if (!isAuthenticated || !userId) {
    return res.status(401).json({ error: "Autenticação necessária." });
  }

  try {
    const user = await clerkClient.users.getUser(userId);
    return res.json({
      userId: user.id,
      role: user.publicMetadata?.role ?? null,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
