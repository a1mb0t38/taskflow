import * as userRepository from "./user.repository"

export const getAllUsers = () =>{
    return userRepository.findAll()
}

export const getUserById = (id: number) =>{
    return userRepository.findById(id)
}

export const createUser = async(payload: any) =>{
    const existing = await userRepository.findByEmail(payload.email)
    if(existing){
        return { ok: false as const, error: "Email already in use"}
    }
    const user = await userRepository.create(payload)
    return { ok: true as const, data: user }
}