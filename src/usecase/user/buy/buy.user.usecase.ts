import { env } from "@/app/env";
import type ProcessPaymentInterface from "../../../infrastructure/user/processPayment/processPayment.interface";
import type FindUserUseCase from "../find/find.user.usecase";
import type { InputCreatePaymentDto, OutputCreatePaymentDto } from "./buy.user.dto";

export default class UserBuyProductUseCase {
	constructor(
		private findUser: FindUserUseCase,
		private processPayment: ProcessPaymentInterface,
	) {}

	async execute(input: InputCreatePaymentDto): Promise<OutputCreatePaymentDto> {
		await this.findUser.execute({ id: input.userId });

		const unitAmount = Number(env.PRICE_PER_IMAGE);
		const currency = env.CURRENCY;

		const paymentDto = {
			userId: input.userId,
			imagesCount: input.imagesCount,
			currency,
			unitAmount,
		} as const;

		const payment = await this.processPayment.userPurchase(paymentDto);

		return {
			url: payment.url,
		};
	}
}
