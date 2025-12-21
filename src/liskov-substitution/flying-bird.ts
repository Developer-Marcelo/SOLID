import { Bird } from "@/liskov-substitution/bird.interface";

export class FlyingBird implements Bird {
  move() {
    console.log("Moving");
  }
}
