import { eq } from "drizzle-orm"
import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main =async () =>{
    // try{
    //     const reuslt = await db.execute<{now: Date}>("select now()")
    //     console.log("database connected successfully")
    //     console.log(reuslt.rows);
    // }catch(error){
    //     console.error("Database connection faild: ", error)
    //     process.exitCode = 1
    // }finally{
    //     await db.$client.end()
    // }

    // inserting data
    // const [result] = await db.insert(usersTable).values({name: "holme", age: 37, email: "holme@gmail.com"}).returning()
    // console.log(result);

    // getting data
    // const users = await db.select().from(usersTable)
    // console.log("ALL", users);

    // getting single user
    // const [john] = await db.select().from(usersTable).where(eq(usersTable.email, "john@gmail.com"))
    // console.log("john", john);
    // if(!john){
    //     console.log("not found");
    // }else{
    //     console.log(john.name);
    // }

    // // updating the data
    // const [update] = await db.update(usersTable).set({age: 31}).where(eq(usersTable.email, "john@gmail.com")).returning()
    // console.log("updating the age:", update);

    // deleting data
    // await db.delete(usersTable).where(eq(usersTable.email, "sarah@gmail.com"))

    await db.$client.end()
}

main()