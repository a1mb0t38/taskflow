import cookieParser from "cookie-parser"
import cors from "cors"
import express, { response, type Request, type Response } from "express"
import { db } from "./db";
import { usersTable } from "./db/schema/users";
import { eq } from "drizzle-orm";
import { userRouters } from "./modules/user/user.route";

export const app = express()

const corsOptions = {
	origin: ["http://localhost:9000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		succes: true,
		message: "this is the root route",
		author: "Noor",
	})
})


app.use("/api/users", userRouters)