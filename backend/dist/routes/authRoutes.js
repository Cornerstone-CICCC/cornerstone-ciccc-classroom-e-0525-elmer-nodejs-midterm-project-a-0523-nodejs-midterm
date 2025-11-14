"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
// ✅ 로그인 / 회원가입 페이지 렌더링
router.get("/login", authController_1.showLogin);
router.get("/register", authController_1.showRegister);
// ✅ 실제 기능
router.post("/login", authController_1.loginUser);
router.post("/register", authController_1.registerUser);
router.get("/logout", authController_1.logoutUser);
exports.default = router;
