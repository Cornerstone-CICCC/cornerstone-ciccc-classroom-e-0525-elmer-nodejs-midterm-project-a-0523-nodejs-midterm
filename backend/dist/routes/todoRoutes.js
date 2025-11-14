"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const todoController_1 = require("../controllers/todoController");
const router = (0, express_1.Router)();
router.get("/", auth_1.requireLogin, todoController_1.listTodos);
router.get("/new", auth_1.requireLogin, todoController_1.showNewForm);
router.post("/new", auth_1.requireLogin, todoController_1.createTodo);
router.get("/:id", auth_1.requireLogin, todoController_1.showTodo);
router.get("/:id/edit", auth_1.requireLogin, todoController_1.showEditForm);
router.post("/:id/edit", auth_1.requireLogin, todoController_1.updateTodo);
// ✅ 여기 추가! (POST)
router.post("/:id/toggle", auth_1.requireLogin, todoController_1.toggleTodo);
router.get("/:id/delete", auth_1.requireLogin, todoController_1.deleteTodo);
exports.default = router;
