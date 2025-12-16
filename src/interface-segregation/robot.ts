import { Workable } from "./workable.interface";

export class Robot implements Workable {
  work(): void {
    console.log("working");
  }
}
