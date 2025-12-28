import server from "./app";
import DBConnect from "./config/db";
import { Env } from "./config/env";
DBConnect();
server.listen(Env.PORT);
