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

// --- CORS CONFIGURATION ---
const allowedOrigins = [
  "http://localhost:5173",
  "https://builderai-1.onrender.com",
  "https://builderai-u2od-theta.vercel.app"
];

if (process.env.ORIGIN) {
  process.env.ORIGIN.split(",").forEach(o => {
    const trimmed = o.trim().replace(/\/$/, "");
    if (trimmed && !allowedOrigins.includes(trimmed)) {
      allowedOrigins.push(trimmed);
    }
  });
}

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);
    
    const normalizedOrigin = origin.replace(/\/$/, "");
    if (allowedOrigins.includes(normalizedOrigin)) {
      callback(null, true);
    } else {
      console.error(`CORS Blocked: ${origin} is not in allowed list`);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

// --- MIDDLEWARES ---
app.use(express.json())
app.use(cookieparse())

// --- ROUTES ---
app.use("/api/auth", Authroute)
app.use("/api/projects", projectRouter)

app.get("/", (req, res) => {
  res.send("Server is live")
})

// --- GLOBAL ERROR HANDLER ---
app.use((err, req, res, _next) => {
  console.error(`[error] ${err.message}`);
  
  // Ensure CORS headers are sent even on error responses
  const origin = req.headers.origin;
  if (origin) {
    const normalizedOrigin = origin.replace(/\/$/, "");
    if (allowedOrigins.includes(normalizedOrigin)) {
      res.header("Access-Control-Allow-Origin", origin);
      res.header("Access-Control-Allow-Credentials", "true");
    }
  }

  const statusCode = err.message === 'Not allowed by CORS' ? 403 : 500;
  res.status(statusCode).json({ error: err.message });
})

const port = process.env.PORT || 3000

app.listen(port, function () {
  console.log(`Server is running on port ${port}`)
})

  res.status(err.message === 'Not allowed by CORS' ? 403 : 500).json({ 
    error: err.message 
  });
});
