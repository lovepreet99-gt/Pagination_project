import { get } from "mongoose";
import {getPaginatedUsers, seedUsers} from "../controllers/usercontroller.js";
import express from "express";

const router = express.Router();

router.get("/", getPaginatedUsers);
router.post("/seed", seedUsers);

export default router;
