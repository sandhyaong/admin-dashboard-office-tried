import { genSalt, hash, compareSync } from "bcryptjs";
import { NextFunction, Request, Response } from "express";

export { genSalt, hash, compareSync }
export * from "./jwt.helper";

export const corsHandler = (req: Request, res: Response, next: NextFunction) => {
    res.setHeader("Access-Control-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Headers", "*")
    res.setHeader("Access-Control-Allow-Methods", "*")
    res.setHeader("strict-origin-when-cross-origin", "*")
    next()
}