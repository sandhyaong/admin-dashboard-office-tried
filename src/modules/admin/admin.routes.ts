import { Router } from "express";
import { verifyJWT } from "../../helpers";
import { getUserProfile, login, registerAdminUser } from "./admin.controller";
export const adminRouter = Router()

adminRouter.post('/register', registerAdminUser)

adminRouter.post('/login',login )
adminRouter.get('/userProfile', verifyJWT ,getUserProfile )

