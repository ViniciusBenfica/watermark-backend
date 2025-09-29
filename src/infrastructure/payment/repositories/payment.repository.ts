import type Payment from "@/domain/payment/entity/payment.entity";
import PaymentFactory from "@/domain/payment/factory/payment.factory";
import type PaymentRepositoryInterface from "@/domain/payment/repositories/payment.repository";
import { type Prisma, PrismaClient, type Payment as PrismaPayment } from "@prisma/client";

export default class PaymentRepository implements PaymentRepositoryInterface {
	prisma: PrismaClient;

	constructor() {
		this.prisma = new PrismaClient();
	}

	async find(id: string): Promise<Payment | null> {
		const payment = await this.prisma.payment.findFirst({
			where: {
				id,
			},
		});

		if (!payment) {
			return null;
		}

		const imagesCount = (payment as unknown as { imagesCount?: number | null }).imagesCount ?? null;
		return PaymentFactory.create(payment.userId, payment.buyDate, payment.status, payment.price, payment.id, imagesCount);
	}

	async create(entity: Payment): Promise<void> {
		const data: Prisma.PaymentUncheckedCreateInput = {
			id: entity.id,
			buyDate: entity.buyDate,
			userId: entity.userId,
			status: entity.status,
			price: entity.price,
			imagesCount: entity.imagesCount ?? null,
		};

		await this.prisma.payment.create({
			data,
		});
	}

	async findAllByUserId(userId: string): Promise<Payment[]> {
		const payments = await this.prisma.payment.findMany({
			where: {
				userId,
			},
		});

		return payments.map((payment: PrismaPayment) => {
			const imagesCount = (payment as unknown as { imagesCount?: number | null }).imagesCount ?? null;
			return PaymentFactory.create(payment.userId, payment.buyDate, payment.status, payment.price, payment.id, imagesCount);
		});
	}
}
