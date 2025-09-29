export interface OutputFindPaymentsByUserIdDto {
	id: string;
	buyDate: Date;
	userId: string;
	status: string;
	price: number;
	imagesCount?: number | null;
}
