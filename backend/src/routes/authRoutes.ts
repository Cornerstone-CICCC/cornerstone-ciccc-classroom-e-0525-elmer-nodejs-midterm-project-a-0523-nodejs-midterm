import { Router } from "express";
import {
  showLogin,
  showRegister,
  registerUser,
  loginUser,
  logoutUser
} from "../controllers/authController";

const router = Router();

// ✅ 로그인 / 회원가입 페이지 렌더링
router.get("/login", showLogin);
router.get("/register", showRegister);

// ✅ 실제 기능
router.post("/login", loginUser);
router.post("/register", registerUser);
router.get("/logout", logoutUser);

export default router;
