import PaymentRepository from "@/infrastructure/payment/repositories/payment.repository";
import CreatePaymentUseCase from "./create.payment.usecase";

export default class CreatePaymentUsecaseFactory {
	static create() {
		return new CreatePaymentUseCase(new PaymentRepository());
	}
}
