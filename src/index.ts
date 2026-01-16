import cors from "cors";
import express from "express";
import app from "./server";
import dotenv from "dotenv";

dotenv.config();

app.use(cors());
app.use(express());

app.listen(8000, () => {
  console.log("server is running okay");
});
