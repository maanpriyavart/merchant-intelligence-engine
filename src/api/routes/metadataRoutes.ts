import { Router } from "express";
import { metadata } from "../controllers/metadataController";

const router = Router();

router.get("/metadata", metadata);

export default router;