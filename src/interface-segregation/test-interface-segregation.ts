import { Human } from "@/interface-segregation/human";
import { Robot } from "@/interface-segregation/robot";
import { Workable } from "@/interface-segregation/workable.interface";
import { Eatable } from "@/interface-segregation/eatable.interface";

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
