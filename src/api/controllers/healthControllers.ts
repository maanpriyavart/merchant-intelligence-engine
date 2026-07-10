import { Request, Response } from "express";

export const healthCheck = (req: Request, res: Response): void => {
    res.status(200).json({
        status: "ok",
        service: "Merchant Intelligence Engine",
        version: "1.0.0"
    });
};