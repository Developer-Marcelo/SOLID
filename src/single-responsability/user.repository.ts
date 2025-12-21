import type { User } from "@/single-responsability/user.interface";

export class UserRepository {
  private users: User[] = [];

  add(user: User): void {
    this.users.push(user);
  }

  delete(name: string): boolean {
    const initialLength = this.users.length;
    this.users = this.users.filter((u) => u.name !== name);
    return initialLength !== this.users.length;
  }

  getByName(name: string): User | undefined {
    return this.users.find((user) => user.name === name);
  }

  getAll(): User[] {
    return this.users;
  }
}
