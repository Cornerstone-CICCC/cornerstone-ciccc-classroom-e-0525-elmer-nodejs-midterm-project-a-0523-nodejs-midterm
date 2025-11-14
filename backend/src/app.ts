import express from "express";
import path from "path";
import dotenv from "dotenv";
import cookieSession from "cookie-session";

import authRoutes from "./routes/authRoutes";
import todoRoutes from "./routes/todoRoutes";

dotenv.config();

const app = express();

// ✅ Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ✅ Session
app.use(
  cookieSession({
    name: "session",
    secret: process.env.SESSION_SECRET!,
    maxAge: 24 * 60 * 60 * 1000
  })
);

// ✅ EJS에서 req.session 사용 가능하게 전달
// (로그인/로그아웃 버튼 표시 위해 필수)
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// ✅ Static files (public 폴더)
app.use(express.static(path.join(__dirname, "../public")));

// ✅ View engine 설정
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));

// ✅ Routes
app.use("/", authRoutes);
app.use("/todos", todoRoutes);

export default app;
