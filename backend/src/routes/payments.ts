import { Router, Response } from "express";
import { db } from "../db/database";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router({ mergeParams: true });
router.use(authenticate);

// GET /api/groups/:groupId/payments — list all payments in a group
router.get("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const { groupId } = req.params;
  try {
    const payments = await db.all(
      `
      SELECT p.*, u.name AS user_name, u.email AS user_email
      FROM payments p
      JOIN users u ON u.id = p.user_id
      WHERE p.group_id = ?
      ORDER BY p.paid_at DESC
    `,
      groupId,
    );
    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// POST /api/groups/:groupId/payments — log a new payment
router.post("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const { groupId } = req.params;
  const { userId, amount, cycleNumber } = req.body;

  if (!userId || !amount || !cycleNumber) {
    res
      .status(400)
      .json({ error: "User ID, amount, and cycle number are required" });
    return;
  }

  try {
    // Check if group exists
    const group = await db.get("SELECT id FROM groups WHERE id = ?", groupId);
    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }

    const result = await db.run(
      "INSERT INTO payments (group_id, user_id, amount, cycle_number) VALUES (?, ?, ?, ?)",
      groupId,
      userId,
      amount,
      cycleNumber,
    );

    res.status(201).json({
      id: result.lastID,
      group_id: groupId,
      user_id: userId,
      amount,
      cycle_number: cycleNumber,
      paid_at: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
