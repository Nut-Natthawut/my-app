import { Hono } from 'hono'
import { UsersRoutes } from '../users/index.js'
import '../db/index.js'
import { ProductsRoutes } from '../products/index.js'
import RolesRoutes from '../roles/index.js'

const app = new Hono()

app.route('/api/products', ProductsRoutes)
app.route('/api/users', UsersRoutes)
app.route('/api/roles',RolesRoutes)

export default app