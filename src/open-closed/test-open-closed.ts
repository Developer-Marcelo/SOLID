import { CreditCard } from "./credit-payment.method";
import { DebitCard } from "./debit-payment.method";
import { PaymentProcessor } from "./payment-processor";
import { Pix } from "./pix-payment.method";

//example 1
const pix = new Pix();
const processorPix = new PaymentProcessor(pix);

processorPix.process(100);

//example 2
const debit = new DebitCard();
const processorDebit = new PaymentProcessor(debit);
processorDebit.process(100);

//example 3
const credit = new CreditCard();
const processorCredit = new PaymentProcessor(credit);
processorCredit.process(100);
