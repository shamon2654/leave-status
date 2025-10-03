import express from "express"
import cors from "cors"
import "dotenv/config"
import { connectDb } from "./config/Db.js"
import path from "path"

const app = express()

app.use(express.json())
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
)

const __dirname = path.resolve()
app.use("/uploads", express.static(path.join(__dirname, "src/uploads")))

//routes
import leaveRoute from "./routes/leaveRoutes.js"
import authRoutes from "./routes/userRoutes.js"

app.use("/api/auth", authRoutes)
app.use("/api/leaves", leaveRoute)

const port = process.env.PORT
app.listen(port, () => {
  connectDb()
  console.log("server run  in port :" + port)
})
