import { Bird } from "./bird.interface";

export class MovingProcessor {
  constructor(private bird: Bird) {}
  process() {
    this.bird.move();
  }
}
