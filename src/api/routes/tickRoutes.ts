import { Router } from "express";
import { tick } from "../controllers/tickController";

const router = Router();

router.post("/tick", tick);

export default router;