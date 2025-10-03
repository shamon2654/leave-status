import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import fs from "fs"
import path from "path"

// Register User
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    // ✅ Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({ msg: "All fields are required" })
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ msg: "Password must be at least 6 characters" })
    }

    // ✅ Check existing user
    const existing = await User.findOne({ email })
    if (existing) {
      // If file uploaded, delete it since user already exists
      if (req.file) {
        const filePath = `src/uploads/${req.file.filename}`
        fs.unlink(filePath, (err) => {
          if (err) console.error("Error deleting file:", err)
        })
      }
      return res.status(400).json({ msg: "User already exists" })
    }

    let fileUrl = ""
    if (req.file) {
      fileUrl = path.join(req.file.filename)
    }

   
    const hash = await bcrypt.hash(password, 10)

   
    const user = await User.create({
      name,
      email,
      password: hash,
      role,
      profileImage: fileUrl,
    })

    res.status(201).json({
      msg: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    })
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}

// Login User
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" })
    }

    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ msg: "Invalid credentials" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ msg: "Invalid credentials" })

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    )

    res.json({
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    })
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}

// Get Current User
export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")
    if (!user) return res.status(404).json({ msg: "User not found" })

    res.json(user)
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
}
