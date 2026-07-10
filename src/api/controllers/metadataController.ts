import { Request, Response } from "express";

export const metadata = (req: Request, res: Response): void => {
    res.status(200).json({
        name: "Merchant Intelligence Engine",
        version: "1.0.0",
        author: "Priyavart Maan",
        framework: "Node.js + Express + TypeScript",
        challenge: "Magicpin AI Challenge",
        description:
            "Deterministic AI decision engine for merchant engagement.",
        endpoints: [
            "/v1/healthz",
            "/v1/metadata",
            "/v1/context",
            "/v1/tick",
            "/v1/reply"
        ]
    });
};