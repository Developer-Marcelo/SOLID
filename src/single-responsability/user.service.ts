import { UserRepository } from "@/single-responsability/user.repository";
import { User } from "@/single-responsability/user.interface";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  add(user: User): void {
    const exists = this.userRepository.getByName(user.name);
    if (exists) {
      throw new Error("User already exists");
    }
    this.userRepository.add(user);
  }

  delete(name: string): void {
    const deleted = this.userRepository.delete(name);
    if (!deleted) {
      throw new Error("User not found");
    }
  }

  getByName(name: string): User | undefined {
    return this.userRepository.getByName(name);
  }

  getAll(): User[] {
    return this.userRepository.getAll();
  }
}
