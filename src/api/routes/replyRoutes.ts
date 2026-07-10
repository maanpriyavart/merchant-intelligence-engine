import { Router } from "express";

import { reply } from "../controllers/replyController";

const router = Router();

router.post("/reply", reply);

export default router;