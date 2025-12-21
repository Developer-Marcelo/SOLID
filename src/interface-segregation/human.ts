import { Eatable } from "@/interface-segregation/eatable.interface";
import { Workable } from "@/interface-segregation/workable.interface";

export class Human implements Workable, Eatable {
  work(): void {
    console.log("working");
  }
  eat(): void {
    console.log("eating");
  }
}
