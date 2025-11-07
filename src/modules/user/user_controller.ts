import { user_service } from "./user_service";

export const user_controller = {

    create_user: async ({ body }: any) => {
        try {

            const { firstname, lastname, age } = body;

            const user = await user_service.create_user({
                first_name: firstname,
                last_name: lastname,
                age: age,
            });

            return {
                success: true,
                data: user,
            }
        } catch (err) {
            console.error("Error creating user:", err);
            return {
                success: false,
                message: "Failed to create user",
                error: (err as Error).message,
            }
        }
    }
}