export default class Payment {
	private _id: string;
	private _buyDate: Date;
	private _status: string;
	private _price: number;
	private _userId: string;
	private _imagesCount?: number | null;

	constructor(id: string, userId: string, buyDate: Date, status: string, price: number, imagesCount?: number | null) {
		this._id = id;
		this._buyDate = buyDate;
		this._userId = userId;
		this._status = status;
		this._price = price;
		this._imagesCount = imagesCount ?? null;
	}

	get id(): string {
		return this._id;
	}

	get buyDate(): Date {
		return this._buyDate;
	}

	get userId(): string {
		return this._userId;
	}

	get status(): string {
		return this._status;
	}

	get price(): number {
		return this._price;
	}

	get imagesCount(): number | null | undefined {
		return this._imagesCount;
	}
}
