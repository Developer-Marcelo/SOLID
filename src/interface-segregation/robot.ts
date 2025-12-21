import { Workable } from "@/interface-segregation/workable.interface";

export class Robot implements Workable {
  work(): void {
    console.log("working");
  }
}
