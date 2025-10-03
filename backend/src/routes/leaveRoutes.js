import express from "express"
import {
  approveLeave,
  createLeave,
  getAllLeave,
  getLeave,
  rejectLeave,
} from "../controllers/leaveController.js"
import { protect } from "../middleware/auth.js"

const router = express.Router()

router.post("/", protect, createLeave)
router.get("/", protect, getAllLeave)
router.get("/:id", protect, getLeave)
router.put("/:id/approve", protect, approveLeave)
router.put("/:id/reject", protect, rejectLeave)

export default router
