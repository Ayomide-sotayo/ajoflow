import { Router, Response } from "express";
import { db } from "../db/database";
import { authenticate, AuthRequest } from "../middleware/auth";
import { Group } from "../types";

const router = Router();
router.use(authenticate);

// GET /api/groups — list groups the current user belongs to
router.get("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user!.userId;
  try {
    const groups = await db.all(
      `
      SELECT g.* FROM groups g
      LEFT JOIN group_members gm ON gm.group_id = g.id AND gm.user_id = ?
      WHERE g.admin_id = ? OR gm.user_id = ?
    `,
      userId,
      userId,
      userId,
    );
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// GET /api/groups/:id — get single group
router.get("/:id", async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const group = (await db.get(
      "SELECT * FROM groups WHERE id = ?",
      req.params.id,
    )) as Group | undefined;
    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }
    res.json(group);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// POST /api/groups — create group (admin only)
router.post("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, description, amount, cycle } = req.body;
  const adminId = req.user!.userId;

  if (!name || !amount) {
    res.status(400).json({ error: "Name and amount are required" });
    return;
  }

  const validCycles = ["weekly", "monthly"];
  const groupCycle = validCycles.includes(cycle) ? cycle : "monthly";

  try {
    const result = await db.run(
      "INSERT INTO groups (name, description, amount, cycle, admin_id) VALUES (?, ?, ?, ?, ?)",
      name,
      description ?? "",
      amount,
      groupCycle,
      adminId,
    );

    // Auto-add creator as first member
    await db.run(
      "INSERT INTO group_members (group_id, user_id, payout_position) VALUES (?, ?, 1)",
      result.lastID,
      adminId,
    );

    res
      .status(201)
      .json({
        id: result.lastID,
        name,
        description,
        amount,
        cycle: groupCycle,
        admin_id: adminId,
      });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// PUT /api/groups/:id — update group
router.put("/:id", async (req: AuthRequest, res: Response): Promise<void> => {
  const { name, description, amount, cycle } = req.body;

  try {
    const group = (await db.get(
      "SELECT * FROM groups WHERE id = ?",
      req.params.id,
    )) as Group | undefined;

    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }
    if (group.admin_id !== req.user!.userId) {
      res.status(403).json({ error: "Only the admin can update this group" });
      return;
    }

    await db.run(
      "UPDATE groups SET name = ?, description = ?, amount = ?, cycle = ? WHERE id = ?",
      name ?? group.name,
      description ?? group.description,
      amount ?? group.amount,
      cycle ?? group.cycle,
      req.params.id,
    );

    res.json({ message: "Group updated" });
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// DELETE /api/groups/:id
router.delete(
  "/:id",
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const group = (await db.get(
        "SELECT * FROM groups WHERE id = ?",
        req.params.id,
      )) as Group | undefined;
      if (!group) {
        res.status(404).json({ error: "Group not found" });
        return;
      }
      if (group.admin_id !== req.user!.userId) {
        res.status(403).json({ error: "Only the admin can delete this group" });
        return;
      }

      await db.run("DELETE FROM groups WHERE id = ?", req.params.id);
      res.json({ message: "Group deleted" });
    } catch (error) {
      res.status(500).json({ error: "Database error" });
    }
  },
);

export default router;
