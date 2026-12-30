import type { Request, Response } from "express";
import * as userService from "./user.service"


export const createUser =async (req: Request, res: Response) =>{
    const result= await userService.createUser(req.body)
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