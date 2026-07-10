import { Router } from "express";
import { saveContext } from "../controllers/contextController";

const router = Router();

router.post("/context", saveContext);

export default router;