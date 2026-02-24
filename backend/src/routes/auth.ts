import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../db/database";
import { User } from "../types";

const router = Router();

// POST /api/auth/register
router.post("/register", async (req: Request, res: Response): Promise<void> => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ error: "Name, email and password are required" });
    return;
  }

  const validRoles = ["admin", "member"];
  const userRole = validRoles.includes(role) ? role : "member";

  try {
    // Check if email already exists
    const existing = await db.get(
      "SELECT id FROM users WHERE email = ?",
      email,
    );
    if (existing) {
      res.status(409).json({ error: "Email already registered" });
      return;
    }

    const password_hash = bcrypt.hashSync(password, 10);

    const result = await db.run(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      name,
      email,
      password_hash,
      userRole,
    );

    const token = jwt.sign(
      { userId: result.lastID, email, role: userRole },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" },
    );

    res.status(201).json({
      token,
      user: { id: result.lastID, name, email, role: userRole },
    });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// POST /api/auth/login
router.post("/login", async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  try {
    const user = (await db.get(
      "SELECT * FROM users WHERE email = ?",
      email,
    )) as User | undefined;

    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "7d" },
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
