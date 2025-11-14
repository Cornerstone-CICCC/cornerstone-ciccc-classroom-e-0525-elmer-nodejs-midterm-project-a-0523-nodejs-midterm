import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";
import { userModel } from "../models/userModel";

/* -----------------------------
   ✅ 로그인 페이지
----------------------------- */
export function showLogin(req: Request, res: Response) {
  res.render("auth/login", { error: null });
}

/* -----------------------------
   ✅ 회원가입 페이지
----------------------------- */
export function showRegister(req: Request, res: Response) {
  res.render("auth/register", { error: null });
}

/* -----------------------------
   ✅ 회원가입 처리
----------------------------- */
export async function registerUser(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render("auth/register", { error: "All fields are required" });
  }

  if (userModel.findByEmail(email)) {
    return res.render("auth/register", { error: "Email already exists" });
  }

  const hash = await bcrypt.hash(password, 10);

  const newUser = userModel.create({
    id: uuid(),
    email,
    passwordHash: hash
  });

  req.session!.userId = newUser.id;

  return res.redirect("/todos");
}

/* -----------------------------
   ✅ 로그인 처리
----------------------------- */
export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;

  const user = userModel.findByEmail(email);

  if (!user) {
    return res.render("auth/login", { error: "Invalid email or password" });
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return res.render("auth/login", { error: "Invalid email or password" });
  }

  req.session!.userId = user.id;

  return res.redirect("/todos");
}

/* -----------------------------
   ✅ 로그아웃
----------------------------- */
export function logoutUser(req: Request, res: Response) {
  req.session = null;
  res.redirect("/login");
}
