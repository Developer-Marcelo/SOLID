import { Bird } from "./bird.interface";

export class Penguin implements Bird {
  move() {
    console.log("Swimming");
  }
}
