export interface InputProcessPaymentDto {
	userId: string;
	imagesCount: number;
	currency: string;
	unitAmount: number; // smallest currency unit (e.g., cents)
}

export interface OutputProcessPaymentDto {
	url: string;
}

export default interface ProcessPaymentInterface {
	userPurchase(input: InputProcessPaymentDto): Promise<OutputProcessPaymentDto>;
}
