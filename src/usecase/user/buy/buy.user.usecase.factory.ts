import ProcessPayment from "../../../infrastructure/user/processPayment/processPayment.service";
import FindUserUsecaseFactory from "../find/find.user.usecase.factory";
import UserBuyProductUseCase from "./buy.user.usecase";

export default class BuyUserUsecaseFactory {
	static create() {
		const findUser = FindUserUsecaseFactory.create();
		const processPayment = new ProcessPayment();

		return new UserBuyProductUseCase(findUser, processPayment);
	}
}
