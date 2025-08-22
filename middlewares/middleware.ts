import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
  const user = (req as any).user;  // comes from JWT

  if (user.role !== "admin") {
    return res.status(403).json({ message: "Admins only!" });
  }
  next();
};

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Read token from HTTP-only cookie
  const token = req.cookies?.token;

  if (!token) return res.status(401).json({ message: "Access token required" });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: "Invalid/Expired token" });
    (req as any).user = user; // attach user payload
    next();
  });
};
  

