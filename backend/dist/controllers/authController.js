"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.showLogin = showLogin;
exports.showRegister = showRegister;
exports.registerUser = registerUser;
exports.loginUser = loginUser;
exports.logoutUser = logoutUser;
const bcrypt_1 = __importDefault(require("bcrypt"));
const uuid_1 = require("uuid");
const userModel_1 = require("../models/userModel");
/* -----------------------------
   ✅ 로그인 페이지
----------------------------- */
function showLogin(req, res) {
    res.render("auth/login", { error: null });
}
/* -----------------------------
   ✅ 회원가입 페이지
----------------------------- */
function showRegister(req, res) {
    res.render("auth/register", { error: null });
}
/* -----------------------------
   ✅ 회원가입 처리
----------------------------- */
function registerUser(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.render("auth/register", { error: "All fields are required" });
        }
        if (userModel_1.userModel.findByEmail(email)) {
            return res.render("auth/register", { error: "Email already exists" });
        }
        const hash = yield bcrypt_1.default.hash(password, 10);
        const newUser = userModel_1.userModel.create({
            id: (0, uuid_1.v4)(),
            email,
            passwordHash: hash
        });
        req.session.userId = newUser.id;
        return res.redirect("/todos");
    });
}
/* -----------------------------
   ✅ 로그인 처리
----------------------------- */
function loginUser(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        const { email, password } = req.body;
        const user = userModel_1.userModel.findByEmail(email);
        if (!user) {
            return res.render("auth/login", { error: "Invalid email or password" });
        }
        const ok = yield bcrypt_1.default.compare(password, user.passwordHash);
        if (!ok) {
            return res.render("auth/login", { error: "Invalid email or password" });
        }
        req.session.userId = user.id;
        return res.redirect("/todos");
    });
}
/* -----------------------------
   ✅ 로그아웃
----------------------------- */
function logoutUser(req, res) {
    req.session = null;
    res.redirect("/login");
}
