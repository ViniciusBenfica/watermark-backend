import { env } from "@/app/env";
import PaymentFactory from "@/domain/payment/factory/payment.factory";
import type PaymentRepositoryInterface from "@/domain/payment/repositories/payment.repository";
import Stripe from "stripe";
import type { InputCreatePaymentDto } from "./create.payment.dto";

export default class CreatePaymentUseCase {
	private stripe: Stripe;

	constructor(private paymentRepository: PaymentRepositoryInterface) {
		this.stripe = new Stripe(env.STRIPE_SECRET_KEY);
	}

	async execute(input: InputCreatePaymentDto) {
		const event = this.stripe.webhooks.constructEvent(input.rawBody, input.sig, env.STRIPE_WEBHOOK_SECRET);
		await this.handleStripeEvent(event);
	}

	private async handleStripeEvent(event: Stripe.Event) {
		switch (event.type) {
			case "checkout.session.completed": {
				const session = event.data.object as Stripe.Checkout.Session;
				await this.handleCheckoutCompleted(session);
				break;
			}
			case "invoice.payment_failed": {
				const invoice = event.data.object as Stripe.Invoice;
				await this.handlePaymentFailed(invoice);
				break;
			}
		}
	}

	private async handleCheckoutCompleted(session: Stripe.Checkout.Session) {
		const userId = session.metadata?.userId;
		const imagesCountStr = session.metadata?.imagesCount;

		if (!userId || !imagesCountStr) {
			throw new Error("Missing required metadata");
		}

		const imagesCount = Number(imagesCountStr);
		const buyDate = new Date();
		const amountTotal = session.amount_total ?? 0; // in cents

		const payment = PaymentFactory.create(userId, buyDate, "paid", amountTotal, undefined, imagesCount);

		await this.paymentRepository.create(payment);
	}

	private async handlePaymentFailed(invoice: Stripe.Invoice) {
		console.log("❌ Payment failed for invoice:", invoice.id);
	}
}
