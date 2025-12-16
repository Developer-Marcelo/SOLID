import { Human } from "./human";
import { Robot } from "./robot";
import { Workable } from "./workable.interface";
import { Eatable } from "./eatable.interface";

function startWork(worker: Workable): void {
  worker.work();
}

function haveLunch(eater: Eatable): void {
  eater.eat();
}

const human = new Human();
const robot = new Robot();

// they both work
startWork(human);
startWork(robot);

// only humans eat
haveLunch(human);
