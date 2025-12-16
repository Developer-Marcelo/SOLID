import { MessageSender } from "./message-sender.interface";

export class WhatsappSender implements MessageSender {
  send(message: string): void {
    console.log(`sending whatsapp: ${message}`);
  }
}
