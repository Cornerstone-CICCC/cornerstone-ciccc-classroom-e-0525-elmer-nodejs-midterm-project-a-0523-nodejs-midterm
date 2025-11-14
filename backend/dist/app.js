"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_session_1 = __importDefault(require("cookie-session"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const todoRoutes_1 = __importDefault(require("./routes/todoRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
// ✅ Body parser
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
// ✅ Session
app.use((0, cookie_session_1.default)({
    name: "session",
    secret: process.env.SESSION_SECRET,
    maxAge: 24 * 60 * 60 * 1000
}));
// ✅ EJS에서 req.session 사용 가능하게 전달
// (로그인/로그아웃 버튼 표시 위해 필수)
app.use((req, res, next) => {
    res.locals.session = req.session;
    next();
});
// ✅ Static files (public 폴더)
app.use(express_1.default.static(path_1.default.join(__dirname, "../public")));
// ✅ View engine 설정
app.set("view engine", "ejs");
app.set("views", path_1.default.join(__dirname, "../views"));
// ✅ Routes
app.use("/", authRoutes_1.default);
app.use("/todos", todoRoutes_1.default);
exports.default = app;
