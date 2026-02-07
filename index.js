import express from "express";
import "dotenv/config";
import bodyParser from "body-parser";
import { connectDB } from "./src/utils/dbConnect.js";
 

const server = express();
 
server.use(bodyParser.json());
server.use(express.json());
 
server.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.BASE_URL || 5000;

server.listen(PORT, () => {
  console.log(`Server is Listening at Port Number : ${PORT}`);
  connectDB();
});
