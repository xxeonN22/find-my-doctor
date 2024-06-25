import dotenv from "dotenv";
import { createServer } from "./server";

dotenv.config();

const app = createServer();

app.listen(process.env.PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${process.env.PORT}`);
});
