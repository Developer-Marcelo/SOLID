import { EmailSender } from "@/dependency-inversion/email-sender";
import { NotificationService } from "@/dependency-inversion/notification.service";
import { SmsSender } from "@/dependency-inversion/sms-sender";
import { WhatsappSender } from "@/dependency-inversion/whatsapp-sender";

const emailSender = new EmailSender();
const smsSender = new SmsSender();
const whatsappSender = new WhatsappSender();

//example 1
const notificationServiceEmail = new NotificationService(emailSender);
notificationServiceEmail.notify("hello email");

//example 2
const notificationServiceSms = new NotificationService(smsSender);
notificationServiceSms.notify("hello sms");

//example 3
const notificationServiceWhatsapp = new NotificationService(whatsappSender);
notificationServiceWhatsapp.notify("hello whatsapp");
