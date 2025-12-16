import { MessageSender } from "./message-sender.interface";

export class EmailSender implements MessageSender {
  send(message: string): void {
    console.log(`sending email: ${message}`);
  }
}
