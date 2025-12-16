import { Bird } from "./bird.interface";

export class FlyingBird implements Bird {
  move() {
    console.log("Moving");
  }
}
