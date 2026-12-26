// import "./config/loadEnv.js"
// import express from "express"
// import cors from "cors"
// import cookieparse from "cookie-parser"
// import { conntectTodatabase } from "./config/db.js"
// import Authroute from "./Routes/AuthRoutes.js"
// import projectRouter from "./Routes/ProjectRoutes.js"

// const app = express()

// conntectTodatabase().catch((error) => {
//   console.error("Database connection failed:", error)
// })

// app.use(express.json())
// app.use(cors({ origin: process.env.ORIGIN?.split(",") || ["http://localhost:5173"], credentials: true }))
// app.use(cookieparse())
// app.use("/api/auth", Authroute)
// app.use("/api/projects", projectRouter)

// app.get("/", (req, res) => {
//   res.send("Server is live")
// })

// app.use((err, _req, res, _next) => {
//   console.log(`[error] ${err.message}`)
//   res.status(500).json({ error: err.message })
// })

// const port = process.env.PORT || 3000

// app.listen(port, function () {
//   console.log(`Server is running on port ${port}`)
// })



import "./config/loadEnv.js"
import express from "express"
import cors from "cors"
import cookieparse from "cookie-parser"
import { conntectTodatabase } from "./config/db.js"
import Authroute from "./Routes/AuthRoutes.js"
import projectRouter from "./Routes/ProjectRoutes.js"

const app = express()

// Connect to Database
conntectTodatabase().catch((error) => {
  console.error("Database connection failed:", error)
})

// --- UPDATED CORS CONFIGURATION ---
const allowedOrigins = [
  "http://localhost:5173",
  "https://builderai-1.onrender.com",
  "https://builderai-u2od-theta.vercel.app"
];

// If you have ORIGIN defined in your .env, add those to the list too
if (process.env.ORIGIN) {
  process.env.ORIGIN.split(",").forEach(origin => {
    if (origin.trim()) allowedOrigins.push(origin.trim());
  });
}

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
// --- END OF CORS CONFIGURATION ---

app.use(express.json())
app.use(cookieparse())

// Routes
app.use("/api/auth", Authroute)
app.use("/api/projects", projectRouter)

app.get("/", (req, res) => {
  res.send("Server is live")
})

// Global Error Handler
app.use((err, _req, res, _next) => {
  console.log(`[error] ${err.message}`)
  res.status(500).json({ error: err.message })
})

const port = process.env.PORT || 3000

app.listen(port, function () {
  console.log(`Server is running on port ${port}`)
})
