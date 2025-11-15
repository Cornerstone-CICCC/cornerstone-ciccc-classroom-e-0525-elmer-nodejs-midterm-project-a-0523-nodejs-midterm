import { Request, Response } from "express";
import { todos } from "../models/todoModel";
import { v4 as uuid } from "uuid";

// ✅ 전체 목록
export function listTodos(req: Request, res: Response) {
  const q = req.query.q ? String(req.query.q).toLowerCase() : "";

  const filtered = q
    ? todos.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      )
    : todos;

  res.render("todos/index", { todos: filtered, q });
}

// ✅ 새 todo 작성 폼
export function showNewForm(req: Request, res: Response) {
  res.render("todos/new");
}

// ✅ todo 생성
export function createTodo(req: Request, res: Response) {
  const { title, description } = req.body;

  todos.push({
    id: uuid(),
    title,
    description,
    completed: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  });

  res.redirect("/todos");
}

// ✅ 상세보기
export function showTodo(req: Request, res: Response) {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.send("Todo not found");

  res.render("todos/show", { todo });
}

// ✅ 수정 페이지 폼
export function showEditForm(req: Request, res: Response) {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.send("Todo not found");

  res.render("todos/edit", { todo });
}

// ✅ 수정 저장 (completed 값까지 저장)
export function updateTodo(req: Request, res: Response) {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.send("Todo not found");

  todo.title = req.body.title;
  todo.description = req.body.description;

  // 🔵 completed 체크박스 처리
  todo.completed = req.body.completed ? true : false;

  todo.updatedAt = Date.now();

  res.redirect("/todos");
}

// ✅ 삭제
export function deleteTodo(req: Request, res: Response) {
  const idx = todos.findIndex((t) => t.id === req.params.id);
  if (idx !== -1) todos.splice(idx, 1);

  res.redirect("/todos");
}

// ✅ 상태 toggle (상세페이지)
export function toggleTodo(req: Request, res: Response) {
  const todo = todos.find((t) => t.id === req.params.id);
  if (!todo) return res.send("Todo not found");

  todo.completed = !todo.completed;
  todo.updatedAt = Date.now();

  res.redirect(`/todos/${todo.id}`);
}
