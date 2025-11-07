import { randomUUIDv7 } from "bun";
import { User } from "./user_model";
import { user_repository } from "./user_repository";

export const user_service = {
    async create_user(data: Omit<User, "id">) {
        const user_id = crypto.randomUUID();
        const now = new Date();

        const user: User = {
            id: user_id,
            ...data,
            created_at: now,
            updated_at: now,
        }

        return user_repository.create_user(user)
    }
}