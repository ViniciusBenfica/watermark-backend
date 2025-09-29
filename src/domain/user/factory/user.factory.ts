import { v4 as uuid } from "uuid";
import User from "../entity/user.entity";

export default class UserFactory {
	static create(name: string, email: string, password: string, id?: string): User {
		return new User(id || uuid(), name, email, password);
	}
}
