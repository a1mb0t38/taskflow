import { response, type Request, type Response } from "express";
import * as userService from "./user.service"
import { createUserSchema } from "./user.validation";
import { z } from "zod";



export const createUser =async (req: Request, res: Response) =>{
    const parsed = createUserSchema.safeParse(req.body)
    if(!parsed.success){
        res.status(400).json({
            success: false,
            message: parsed.error.issues[0]?.message ?? "validation faild",
            error: z.flattenError(parsed.error)
        })
        return
    }
    const result= await userService.createUser(parsed.data)
    if(!result.ok){
        res.status(409).json({ success: false, message: result.error })
        return 
    }
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: result.data
    })
}


export const AllUser = async(_req: Request, res: Response) =>{
    const users = await userService.getAllUsers()
    res.status(200).json({
        success: true,
        message: "users retrived successfully",
        data: users
    })
}

export const allUserById =async (req: Request, res: Response) =>{
    const id = Number(req.params.id)
	const users = await userService.getUserById(id)
	if(!users){
		res.status(404).json({
			success: false,
			message: "user not found"
		})
		return
	}

	res.status(200).json({
		success: true,
		message: "user retrived successfully",
		data: users
	})
}

export const updateUser = async(req: Request, res: Response) =>{
    const id = Number(req.params.id)
    const result = await userService.updateUser(id, req.body)
    if(!result.ok){
        const statusCode = result.reason == "NOT_FOUND" ? 404 : 409
        res.status(statusCode).json({
            success: false,
            message: result.error,

        })
        return
    }
    res.status(200).json({
        success: true,
        message: "user updated successfully",
        data: result.data
    })
}

export const deletesuser =async (req: Request, res: Response)=>{
    const id = Number(req.params.id)
    const user = await userService.deleteuser(id)
    if(!user){
        res.status(404).json({
            success: false,
            message: "user not found"
        })
        return
    }
    res.status(200).json({
        success: true,
        message: "user deleted successfully",
        data: user
    })
}