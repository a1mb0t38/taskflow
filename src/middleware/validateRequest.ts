

import type { NextFunction, Request, Response } from "express";
import { z } from "zod";


export const validateRequest = (schema: z.ZodType) =>{
    return async (req: Request, res: Response, next: NextFunction)=>{
        const reault = await schema.safeParseAsync(req.body)
        if(!reault.success){
            res.status(400).json({
            success: false,
            message: reault.error.issues[0]?.message ?? "validation faild",
            error: z.flattenError(reault.error)
        })
            return
        }
        req.body = reault.data
        next()
    }
}