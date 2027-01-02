import { z } from "zod"

import { createUserSchema } from "../modules/user/user.validation";

// const nameSchema = z.string().trim().min(1).max(255)

// // const result = nameSchema.safeParse("Rahim")
// // console.log(result.error?.issues);
// const good = nameSchema.safeParse("        rahim       ")
// const bad = nameSchema.safeParse("     ")
// console.log("good:", good.data);
// console.log("bad:", bad.error?.issues);
// console.log("still running");


const result = createUserSchema.safeParse({
    name: "      ",
    age: 24,
    email: "RAHIM@gmail.com",
    role: "ADMIN"
})
if(!result.success){
    console.log("message:", result.error.issues[0]?.message);
    console.log("error:", z.flattenError(result.error));
}

console.log(result);