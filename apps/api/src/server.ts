import app from "./app";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";

const start = async (): Promise<void> => {
  await connectDatabase();
  app.listen(env.port, () => console.log(`TASKORA API listening on port ${env.port}`));
};

start().catch((error: unknown) => {
  console.error("API startup failed", error);
  process.exitCode = 1;
});
