import { PaymentMethod } from "@/open-closed/payment-method.interface";

export class PaymentProcessor {
  constructor(private paymentMethod: PaymentMethod) {}

  process(amount: number): void {
    this.paymentMethod.pay(amount);
  }
}
