import "dotenv/config";
import express from "express";
import type { Application } from "express";
import { createServer } from "http";
import cors from "cors";
import cookieParser from "cookie-parser";
const app: Application = express();
const server = createServer(app);
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true, // if you want to send cookies
  })
);

/*routes*/
app.use("/api/category", (await import("@/routes/category.route")).default);
app.use("/api/seller", (await import("@/routes/seller.route")).default);
export default server;
