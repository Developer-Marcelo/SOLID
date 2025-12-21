import { MessageSender } from "@/dependency-inversion/message-sender.interface";

export class SmsSender implements MessageSender {
  send(message: string): void {
    console.log(`sending sms: ${message}`);
  }
}
