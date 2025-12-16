import { Eatable } from "./eatable.interface";
import { Workable } from "./workable.interface";

export class Human implements Workable, Eatable {
  work(): void {
    console.log("working");
  }
  eat(): void {
    console.log("eating");
  }
}
