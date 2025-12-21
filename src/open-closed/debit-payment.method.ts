import { PaymentMethod } from "@/open-closed/payment-method.interface";

export class DebitCard implements PaymentMethod {
  pay(amount: number): void {
    console.log(`Pagando ${amount} via Cartão de Débito`);
  }
}
