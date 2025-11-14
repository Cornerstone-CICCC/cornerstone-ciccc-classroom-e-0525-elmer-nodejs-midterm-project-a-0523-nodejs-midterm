"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = void 0;
class UserModel {
    constructor() {
        this.users = [];
    }
    create(user) {
        this.users.push(user);
        return user;
    }
    findByEmail(email) {
        return this.users.find(u => u.email === email);
    }
    findById(id) {
        return this.users.find(u => u.id === id);
    }
}
exports.userModel = new UserModel();
