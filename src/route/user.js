import express from "express";
import { userValidate, getUser } from "../controller/uservalidate.js";

const router = express.Router();

router.post("/validate", userValidate);
router.get("/get", getUser);

export default router;