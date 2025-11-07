import { Elysia } from "elysia";
import { query } from "./db";
import { user_controller } from "./modules/user/user_controller";
import { user_routes } from "./modules/user/user_routes";

const app = new Elysia();

const testDBConnection = async () => {
  try {
    const result = await query("SELECT NOW()");
    console.log("Connected to PostgreSQL at:", result.rows[0].now);
  } catch (err) {
    console.error("Cannot connect to PostgreSQL:", (err as Error).message);
    process.exit(1);
  }
}

await testDBConnection();

user_routes(app);

app.listen(5010, () => {
  console.log("Server running at http://localhost:5010");
})
