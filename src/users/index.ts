import { zValidator } from "@hono/zod-validator"
import { Hono } from "hono"
import z from "zod"
import db from "../db/index.js"

export const UsersRoutes = new Hono()

type User = {
    id: number
    username: string,
    password: string,
    firstname: string,
    lastname: string
}

UsersRoutes.get('/', (c) => {
    let sql = 'SELECT * FROM users'
    let stmt = db.prepare<[], User>(sql)
    let users : User[] = stmt.all()
    return c.json({ message : 'list of users', data: users})
})