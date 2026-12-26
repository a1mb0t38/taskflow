import { db } from "./db";

const main =async () =>{
    try{
        const reuslt = await db.execute<{now: Date}>("select now()")
        console.log("database connected successfully")
        console.log(reuslt.rows);
    }catch(error){
        console.error("Database connection faild: ", error)
        process.exitCode = 1
    }finally{
        await db.$client.end()
    }
}

main()