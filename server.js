import dotenv from "dotenv";
import https from "https";
import fs from "fs";
import app from "./app.js";

process.on("unhandledRejection", (reason, promise) => {
  console.error("💥 Unhandled Rejection:", reason);
});

dotenv.config();

const PORT = process.env.PORT || 5000;
app.listen(5000, () => console.log("HTTPS server running on ${PORT}"));
