import { createServer } from "./server";

const app = createServer();

app.listen(3000, () => {
  // eslint-disable-next-line no-console -- This console log is used for debugging purposes
  console.log("API listening on port 3000");
});
