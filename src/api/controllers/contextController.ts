import { Request, Response } from "express";
import contextRepository from "../../repository/ContextRepository";

export const saveContext = (
    req: Request,
    res: Response
): void => {

    contextRepository.save(req.body);

    res.status(200).json({
        success: true,
        message: "Context Stored Successfully",
        data: contextRepository.getContext()
    });

};