import dotenv from "dotenv";
import { createServer } from "./server";

dotenv.config();

const app = createServer();

app.listen(process.env.BE_PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on port ${process.env.BE_PORT}`);
});
