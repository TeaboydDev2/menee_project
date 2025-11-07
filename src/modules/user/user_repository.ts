import { query } from "../../db";
import { User } from "./user_model";

export const user_repository = {

    async create_user(data: User): Promise<User> {

        const result = await query(
            `INSERT INTO users (
            id,
            firstname,
            lastname,
            age,
            created_at,
            updated_at
            ) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
            [data.id, data.first_name, data.last_name, data.age, data.created_at, data.updated_at]
        )
        return result.rows[0]
    },

    async find_all_user(): Promise<User[]> {
        const result = await query(`SELECT * FROM users ORDER BY id ASC`);
        return result.rows;
    },

    async find_by_id(id: string): Promise<User | null> {
        const result = await query(`SELECT * FROM users WHERE id = $1`, [id])
        return result.rows[0] || null
    },

    async delete_user(id: string): Promise<boolean> {
        await query(`DELETE FROM users WHERE id = $1`, [id]);
        return true
    },
}