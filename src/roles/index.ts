import { Hono } from "hono";
import db from "../db/index.js";
import z from "zod";
import { zValidator } from "@hono/zod-validator";

export const RolesRoutes = new Hono();

const roleSchema = z.object({
    name: z.string().min(3,"Role name must be at least 3 characters long")
})
type Role = {
    id: number;
    name: string;
}

RolesRoutes.get("/", (c) => {
    let sql = "SELECT * FROM roles";
    let stmt = db.prepare(sql);
    let role = stmt.all();
    return c.json({ message : "List of roles" , data : role})
})

RolesRoutes.get("/:id", (c) => {
    const id  = c.req.param('id');
    let sql = "SELECT * FROM roles WHERE id = ?";// ใช้ ?
    let stmt = db.prepare(sql);// ไม่ต้องใส่ Generic ให้ซับซ้อน
    let role = stmt.get(id) // ส่ง id ไปแทนที่ ? ตรงๆ
    
    if(!role) {
        return c.json({ message : `Role with ID : ${id} not found`}, 404)
    }
    return c.json({ message : `Role details for ID : ${id}`, data:role})
})

RolesRoutes.post("/", zValidator('json', roleSchema, (result,c) => {
    if(!result.success){
        const formatErrors = result.error.issues.map((issue) => ({
            field: issue.path[0],
            message: issue.message
        }));
        return c.json({ message : "Error creating role", errors : formatErrors }, 400);
    }
}),

async (c) => {
    try{
        const body  = c.req.valid('json');
        let sql = "INSERT INTO roles (name) VALUES (?)";
        let stmt = db.prepare(sql);
        let INTO = stmt.run(body.name);

        return c.json({ message : "Role created successfully",
            data : {
            id : INTO.lastInsertRowid,
            name : body.name
        }
    }, 201)

    }catch(err){
        return c.json({ message : "Error creating role", error : (err) }, 500)
    }
}
)

RolesRoutes.put("/:id" ,zValidator('json', roleSchema ,(result,c) => {
    if(!result.success){
        const formatErrors = result.error.issues.map((issue) => ({
            field: issue.path[0],
            message: issue.message
        }));
        return c.json({ message : "Error updating role", errors : formatErrors }, 400);
    }
}),

async (c) => {
    try{
        const  id  = c.req.param('id');
        const body = await c.req.valid('json');
        
        let sql = "UPDATE roles SET name = ? WHERE id = ?";
        let stmt = db.prepare(sql);
        let find = stmt.run(body.name, id);
        if(find.changes === 0) {
            return c.json({ message : `Role with ID : ${id} not found`} , 404)
        }
        return c.json({ message : "Role updated successfully" , data :{
            id : Number(id),
            name : body.name
        }})
        
    }catch(err){
        return c.json({ message : "Error updating role" , error : err})
    }
})

//goal delete role by id
//rules return 404 if role not found
//output message role deleted successfully

RolesRoutes.delete("/:id", (c) => {
    const id  = c.req.param('id');
    let sql = "DELETE FROM roles WHERE id = ?";
    let stmt = db.prepare(sql);
    let find = stmt.run(id);
    if(find.changes === 0) {
        return c.json({ message : `Role with ID : ${id} not found`} , 404)
    }
    return c.json({ message : `Role deleted with ID : ${id} successfully`} , 200)
})
export default RolesRoutes;

