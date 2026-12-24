import { app } from "./app";
import { env } from "./config/env";


const bootstrap = () =>{
    app.listen(env.PORT, (err)=>{
        if(err){
            console.error("Failed to start the server", err)
            process.exit()
        }
        console.log(`Server is running on http://localhost:${env.PORT}`);
    })
}

bootstrap()