import { MessageSender } from "./message-sender.interface";

export class NotificationService {
  constructor(private messageSender: MessageSender) {}

  notify(message: string): void {
    this.messageSender.send(message);
  }
}
