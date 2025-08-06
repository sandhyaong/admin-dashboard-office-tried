import { Router } from "express"
import { verifyJWT } from "../../helpers/jwt.helper"
import { createCategory, deleteCategory, getAllCategory, getCategories, updateCategory} from "./category.controller"

export const categoryRouter = Router()

categoryRouter.get('/activeCategory', getCategories )
categoryRouter.post('/category', verifyJWT, createCategory)
categoryRouter.get('/allCategory',verifyJWT, getAllCategory )
categoryRouter.put('/updateCategory/:id',verifyJWT, updateCategory)
categoryRouter.delete('/deleteCategory/:id',verifyJWT, deleteCategory)