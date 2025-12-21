import { Bird } from "@/liskov-substitution/bird.interface";

export class MovingProcessor {
  constructor(private bird: Bird) {}
  process() {
    this.bird.move();
  }
}
