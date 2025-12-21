import { Bird } from "@/liskov-substitution/bird.interface";

export class Penguin implements Bird {
  move() {
    console.log("Swimming");
  }
}
