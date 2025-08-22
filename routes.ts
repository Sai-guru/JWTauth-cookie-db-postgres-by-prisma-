
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { Router } from "express";
import { hash, compare } from "bcrypt-ts";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();
const prisma = new PrismaClient();
const router = Router();


// Auth Register - POST method
export const register = router.post("/register", async (req: Request, res: Response) => {
    try {
        const { email_id, password, name, phone_number,role } = req.body;
        const hashedPassword = await hash(password, 8);
        const newUser = await prisma.user.create({data: { email_id, password: hashedPassword, name, phone_number,role :role || 'client'}});
        res.json({ message: "Register successful", data: newUser });

    } catch (err) {
        console.error("Register Error:", err);
        res.status(500).json({ message: "Register failed" });
    }
});


// Auth Login - POST method
export const login = router.post("/login", async (req: Request, res: Response) => {
    try {
        const { email_id, password } = req.body;
        const userThing = await prisma.user.findUnique({ where: { email_id } });
        if (!userThing) return res.status(404).json({ message: "User not found" });

        const validPass = await compare(password, userThing.password);
        if (validPass) {
            const token = jwt.sign({ id: userThing.user_id ,role: userThing.role}, process.env.JWT_SECRET as string, { expiresIn: "2d" });
            res.cookie("token", token, {
              httpOnly: true,
              // secure: process.env.NODE_ENV === "production", // use true in production
              sameSite: "lax", // or "strict"
              maxAge: 2 * 24 * 60 * 60 * 1000 // 2 days
            });
            return res.json({ message: "Login successful", data: userThing, token });
        }
        return res.status(401).json({ message: "Invalid password" });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).json({ message: "Login failed" });
    }
});

// Get all users - GET method - only Admin access
export const getAllUsers = router.get("/users",async(req: Request, res: Response) => {
    try {
        const allUsersInfo =  await prisma.user.findMany();
        res.json({ message: "Users fetched successfully", data: allUsersInfo });
    } catch (err) {
        console.error("Get All Users Error:", err);
        res.status(500).json({ message: "Failed to fetch users" });
    }
});



