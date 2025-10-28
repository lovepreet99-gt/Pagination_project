import connectDb from './config/db.js';
import express from "express";
import dotenv from "dotenv";
import userroute from "./routes/userroute.js";

dotenv.config();
const app = express();

app.use(express.json());

connectDb();
app.use("/api/users", userroute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});