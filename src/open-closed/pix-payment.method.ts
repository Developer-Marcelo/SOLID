import { PaymentMethod } from "@/open-closed/payment-method.interface";

export class Pix implements PaymentMethod {
  pay(amount: number): void {
    console.log(`Pagando ${amount} via Pix`);
  }
}
