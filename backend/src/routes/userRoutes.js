import express from "express"
import { getUser, login, register } from "../controllers/userController.js"
import { protect } from "../middleware/auth.js"
import { upload } from "../middleware/uploads.js"

const router = express.Router()

router.post("/register", upload.single("profileImage"), register)
router.post("/login", login)
router.get("/user", protect, getUser)

export default router
