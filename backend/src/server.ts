import express from "express";
import { env } from "./config/env";
import cors from "cors";
import connectDB from "./config/db";
import routes from "./routes";
import session from "express-session";
// Connect to database
connectDB();

const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
app.use(
  session({
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: {
      secure: false, // Set to true if your server is running on HTTPS
      maxAge: 60 * 60 * 1000, // 24 hours
    },
  }),
);

// Routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api", routes);

app.listen(env.PORT, () => {
  console.log(`Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
});

export default app;
