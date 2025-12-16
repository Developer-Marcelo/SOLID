import { PaymentMethod } from "./payment-method.interface";

export class CreditCard implements PaymentMethod {
  pay(amount: number): void {
    console.log(`Pagando ${amount} via Cartão de Crédito`);
  }
}
