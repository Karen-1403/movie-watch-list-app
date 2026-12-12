import jwt from "jsonwebtoken";
import { db } from "../prisma/db.ts";

// Read the token from the request
// Check if the token is valid
export const authMiddleware = async (req, res, next) => {
  console.log("authMiddleware called");
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({ error: "Not authorized, no token provided" });
  }

  try {
    // Verify that token is valid and extract the user ID from the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await db.orm.public.User.where({ id: decoded.id }).first();
    if (!user) {
      return res.status(401).json({ error: "User no longer exists" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Not authorized, token failed" });
  }
};
