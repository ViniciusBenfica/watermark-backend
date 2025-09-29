import { v4 as uuid } from "uuid";
import Payment from "../entity/payment.entity";

export default class PaymentFactory {
	static create(userId: string, buyDate: Date, status: string, price: number, id?: string, imagesCount?: number | null): Payment {
		return new Payment(id || uuid(), userId, buyDate, status, price, imagesCount);
	}
}
