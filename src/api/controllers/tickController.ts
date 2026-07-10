import { Request, Response } from "express";
import contextRepository from "../../repository/ContextRepository";

export const tick = (req: Request, res: Response) => {
    contextRepository.save({
        trigger: req.body.trigger
    });

    res.status(200).json({
        success: true,
        message: "Trigger received"
    });
};