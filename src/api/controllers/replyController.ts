import { Request, Response } from "express";

import contextRepository from "../../repository/ContextRepository";

import { compose } from "../../engine/DecisionEngine";

export const reply = (req: Request, res: Response) => {

    const context = contextRepository.getContext();

    const result = compose(context);

    res.status(200).json(result);

};