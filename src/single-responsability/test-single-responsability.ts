import { UserRepository } from "@/single-responsability/user.repository";
import { UserService } from "@/single-responsability/user.service";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

//example add
const user = { name: "Marcelo", age: 30 };
userService.add(user);

//example getByName
const userByName = userService.getByName("Marcelo");
console.log(userByName);

//example getAll
const allUsers = userService.getAll();
console.log(allUsers);

//example delete
userService.delete("Marcelo");
const allUsers2 = userService.getAll();
console.log(`Before delete: ${JSON.stringify(allUsers)}`);
console.log(`After delete: ${JSON.stringify(allUsers2)}`);
