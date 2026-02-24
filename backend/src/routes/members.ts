import { Router, Response } from "express";
import { db } from "../db/database";
import { authenticate, AuthRequest } from "../middleware/auth";

const router = Router({ mergeParams: true });
router.use(authenticate);

// GET /api/groups/:groupId/members — list members with payout order
router.get("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const { groupId } = req.params;
  try {
    const members = await db.all(
      `
      SELECT gm.id, gm.payout_position, gm.created_at,
             u.id AS user_id, u.name, u.email, u.role
      FROM group_members gm
      JOIN users u ON u.id = gm.user_id
      WHERE gm.group_id = ?
      ORDER BY gm.payout_position ASC
    `,
      groupId,
    );
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

// POST /api/groups/:groupId/members — add a member by email
router.post("/", async (req: AuthRequest, res: Response): Promise<void> => {
  const { groupId } = req.params;
  const { email } = req.body;

  if (!email) {
    res.status(400).json({ error: "Member email is required" });
    return;
  }

  try {
    // Only the admin can add members
    const group = (await db.get(
      "SELECT * FROM groups WHERE id = ?",
      groupId,
    )) as { admin_id: number } | undefined;
    if (!group) {
      res.status(404).json({ error: "Group not found" });
      return;
    }
    if (group.admin_id !== req.user!.userId) {
      res.status(403).json({ error: "Only the group admin can add members" });
      return;
    }

    const user = (await db.get(
      "SELECT * FROM users WHERE email = ?",
      email,
    )) as { id: number } | undefined;
    if (!user) {
      res.status(404).json({ error: "No user found with that email" });
      return;
    }

    // Get next payout position
    const posRow = (await db.get(
      "SELECT MAX(payout_position) AS max_pos FROM group_members WHERE group_id = ?",
      groupId,
    )) as { max_pos: number | null };
    const nextPos = (posRow.max_pos ?? 0) + 1;

    await db.run(
      "INSERT INTO group_members (group_id, user_id, payout_position) VALUES (?, ?, ?)",
      groupId,
      user.id,
      nextPos,
    );
    res.status(201).json({ message: "Member added", payout_position: nextPos });
  } catch (error) {
    res.status(409).json({ error: "User is already a member of this group" });
  }
});

// DELETE /api/groups/:groupId/members/:userId
router.delete(
  "/:userId",
  async (req: AuthRequest, res: Response): Promise<void> => {
    const { groupId, userId } = req.params;

    try {
      const group = (await db.get(
        "SELECT * FROM groups WHERE id = ?",
        groupId,
      )) as { admin_id: number } | undefined;
      if (!group) {
        res.status(404).json({ error: "Group not found" });
        return;
      }
      if (group.admin_id !== req.user!.userId) {
        res
          .status(403)
          .json({ error: "Only the group admin can remove members" });
        return;
      }

      await db.run(
        "DELETE FROM group_members WHERE group_id = ? AND user_id = ?",
        groupId,
        userId,
      );
      res.json({ message: "Member removed" });
    } catch (error) {
      res.status(500).json({ error: "Database error" });
    }
  },
);

export default router;
