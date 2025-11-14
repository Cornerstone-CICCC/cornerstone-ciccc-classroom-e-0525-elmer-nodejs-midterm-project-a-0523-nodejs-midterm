import { Router } from "express";
import { requireLogin } from "../middleware/auth";
import {
  listTodos,
  showNewForm,
  createTodo,
  showTodo,
  showEditForm,
  updateTodo,
  deleteTodo,
  toggleTodo,
} from "../controllers/todoController";

const router = Router();

router.get("/", requireLogin, listTodos);

router.get("/new", requireLogin, showNewForm);
router.post("/new", requireLogin, createTodo);

router.get("/:id", requireLogin, showTodo);

router.get("/:id/edit", requireLogin, showEditForm);
router.post("/:id/edit", requireLogin, updateTodo);

// ✅ 여기 추가! (POST)
router.post("/:id/toggle", requireLogin, toggleTodo);

router.get("/:id/delete", requireLogin, deleteTodo);

export default router;
