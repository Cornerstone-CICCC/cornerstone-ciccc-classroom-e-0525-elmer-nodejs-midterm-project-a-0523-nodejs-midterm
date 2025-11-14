export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

class UserModel {
  private users: User[] = [];

  create(user: User): User {
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  findById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }
}

export const userModel = new UserModel();
