import mongoose from "mongoose";
import { Env } from "./env";
async function DBConnect() {
  try {
    await mongoose.connect(Env.SERVER_URL);
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}
export default DBConnect;
