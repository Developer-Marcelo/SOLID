import { MessageSender } from "@/dependency-inversion/message-sender.interface";

export class WhatsappSender implements MessageSender {
  send(message: string): void {
    console.log(`sending whatsapp: ${message}`);
  }
}
