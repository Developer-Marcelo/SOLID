import { FlyingBird } from "./flying-bird";
import { MovingProcessor } from "./moving-processor";
import { Penguin } from "./penguin";

//example 1
const penguin = new Penguin();
const movingProcessorPenguin = new MovingProcessor(penguin);
movingProcessorPenguin.process();

//example 2
const flyingBird = new FlyingBird();
const movingProcessorFlyingBird = new MovingProcessor(flyingBird);
movingProcessorFlyingBird.process();
