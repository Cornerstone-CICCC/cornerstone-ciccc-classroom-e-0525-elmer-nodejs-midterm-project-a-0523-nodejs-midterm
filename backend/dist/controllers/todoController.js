"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listTodos = listTodos;
exports.showNewForm = showNewForm;
exports.createTodo = createTodo;
exports.showTodo = showTodo;
exports.showEditForm = showEditForm;
exports.updateTodo = updateTodo;
exports.deleteTodo = deleteTodo;
exports.toggleTodo = toggleTodo;
const todoModel_1 = require("../models/todoModel");
const uuid_1 = require("uuid");
// ✅ 전체 목록
function listTodos(req, res) {
    const q = req.query.q ? String(req.query.q).toLowerCase() : "";
    const filtered = q
        ? todoModel_1.todos.filter((t) => t.title.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q))
        : todoModel_1.todos;
    res.render("todos/index", { todos: filtered, q });
}
// ✅ 새 todo 작성 폼
function showNewForm(req, res) {
    res.render("todos/new");
}
// ✅ todo 생성
function createTodo(req, res) {
    const { title, description } = req.body;
    todoModel_1.todos.push({
        id: (0, uuid_1.v4)(),
        title,
        description,
        completed: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
    });
    res.redirect("/todos");
}
// ✅ 상세보기
function showTodo(req, res) {
    const todo = todoModel_1.todos.find((t) => t.id === req.params.id);
    if (!todo)
        return res.send("Todo not found");
    res.render("todos/show", { todo });
}
// ✅ 수정 페이지 폼
function showEditForm(req, res) {
    const todo = todoModel_1.todos.find((t) => t.id === req.params.id);
    if (!todo)
        return res.send("Todo not found");
    res.render("todos/edit", { todo });
}
// ✅ 수정 저장 (completed 값까지 저장)
function updateTodo(req, res) {
    const todo = todoModel_1.todos.find((t) => t.id === req.params.id);
    if (!todo)
        return res.send("Todo not found");
    todo.title = req.body.title;
    todo.description = req.body.description;
    // 🔵 completed 체크박스 처리
    todo.completed = req.body.completed ? true : false;
    todo.updatedAt = Date.now();
    res.redirect("/todos");
}
// ✅ 삭제
function deleteTodo(req, res) {
    const idx = todoModel_1.todos.findIndex((t) => t.id === req.params.id);
    if (idx !== -1)
        todoModel_1.todos.splice(idx, 1);
    res.redirect("/todos");
}
// ✅ 상태 toggle (상세페이지)
function toggleTodo(req, res) {
    const todo = todoModel_1.todos.find((t) => t.id === req.params.id);
    if (!todo)
        return res.send("Todo not found");
    todo.completed = !todo.completed;
    todo.updatedAt = Date.now();
    res.redirect(`/todos/${todo.id}`);
}
