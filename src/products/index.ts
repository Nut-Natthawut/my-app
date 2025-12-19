import { zValidator } from "@hono/zod-validator"
import { Hono } from "hono"
import z from "zod"

export const ProductsRoutes = new Hono()
const productSchema = z.object( {
    code:z.number().int("รหัสสินค้าต้องเป็นจำนวนเต็ม").min(10000,"รหัสต้องมีมากกว่า 5 หลัก"),
    name:z.string().min(3,"ชื่อต้องมีความยาวอย่างน้อย 3 ตัวอักษร"),
    price:z.number().positive("ราคาขายต้องมากกว่า 0"),
    cost:z.number().positive('ต้นทุนต้องมากกว่า 0'),
    note: z.string().optional(),
})

ProductsRoutes.post('/', zValidator('json',productSchema),(c) => {
    const data = c.req.valid('json')
    return c.json({ message: 'create a new product', product:data, },201)
})