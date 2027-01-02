import * as userRepository from "./user.repository"
import type { createUserInputType } from "./user.validation";

export const getAllUsers = () =>{
    return userRepository.findAll()
}

export const getUserById = (id: number) =>{
    return userRepository.findById(id)
}

export const createUser = async(payload: createUserInputType) =>{
    const existing = await userRepository.findByEmail(payload.email)
    if(existing){
        return { ok: false as const, error: "Email already in use"}
    }
    const user = await userRepository.create(payload)
    return { ok: true as const, data: user }
}

export const updateUser =async (id:number, payload: any) =>{
    const existing = await userRepository.findById(id)
    if(!existing){
        return {
            ok: false as const,
            reason: "not_found" as const,
            error: "user not found",
        }
    }
    if(payload.email !== undefined){
        const emailOwner = await userRepository.findByEmail(payload.email)
        if(emailOwner && emailOwner.id !== id){
            return {
                ok: false as const,
                reason: "EMAIL_TAKEN" as const,
                error: "Email is already in use",
            }
        }
    }

    const updated = await userRepository.update(id, payload)
    if(!updated){
        return {
            ok: false as const,
            reason: "NOT_FOUND" as const,
            errro: "user not found",
        }
    }
    return { ok: true as const, data: updated }
     
}

export const deleteuser = (id: number) =>{
    return userRepository.remove(id)
}