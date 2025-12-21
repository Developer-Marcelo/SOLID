import { CreditCard } from "@/open-closed/credit-payment.method";
import { DebitCard } from "@/open-closed/debit-payment.method";
import { PaymentProcessor } from "@/open-closed/payment-processor";
import { Pix } from "@/open-closed/pix-payment.method";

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
