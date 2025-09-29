import Stripe from "stripe";
import { env } from "../../../app/env";
import type ProcessPaymentInterface from "./processPayment.interface";
import type { InputProcessPaymentDto } from "./processPayment.interface";

export default class ProcessPayment implements ProcessPaymentInterface {
	private stripe: Stripe;

	constructor() {
		this.stripe = new Stripe(env.STRIPE_SECRET_KEY);
	}

	async userPurchase(paymentData: InputProcessPaymentDto) {
		try {
			const session = await this.stripe.checkout.sessions.create({
				payment_method_types: ["card"],
				mode: "payment",
				line_items: [
					{
						price_data: {
							currency: paymentData.currency,
							product_data: {
								name: `Watermark Images (${paymentData.imagesCount})`,
							},
							unit_amount: paymentData.unitAmount,
						},
						quantity: paymentData.imagesCount,
					},
				],
				customer: paymentData.userId,
				success_url: env.FRONTEND_URL,
				cancel_url: env.FRONTEND_URL,
				metadata: {
					userId: paymentData.userId,
					imagesCount: String(paymentData.imagesCount),
				},
			});

			return { url: session.url! };
		} catch (error) {
			throw new Error("Error when calling the payment route");
		}
	}
}
