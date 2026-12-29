import cookieParser from "cookie-parser"
import cors from "cors"
import express, { response, type Request, type Response } from "express"
import { db } from "./db";
import { usersTable } from "./db/schema/users";
import { eq } from "drizzle-orm";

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

app.get("/api/users", async(_req: Request, res: Response)=>{
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "Users retrived successfully",
		data: users,
	})
})

app.post("/api/users", async(req: Request, res: Response)=>{
	const [users] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "user created successfully",
		data: users
	})
})

app.get("/api/users/:id", async(req: Request, res: Response)=>{
	const id = Number(req.params.id)
	const [users] = await db.select().from(usersTable).where(eq(usersTable.id, id))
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

})

