import dotenv from "dotenv";

const nodeEnv = process.env.NODE_ENV ?? "development";

if (nodeEnv !== "production") {
    dotenv.config({ path: `.env.${nodeEnv}`, quiet: true });
}
