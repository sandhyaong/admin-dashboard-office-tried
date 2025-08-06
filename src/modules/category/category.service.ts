import { NextFunction } from "express"
import { CategoryModel } from "../../models"
import { model } from "mongoose";

const Category = model<CategoryModel>('Category')

const addCategory = async(userObj: CategoryModel, next: NextFunction)=> {
    try {
       const category =await new Category(userObj).save()
       return category
    } catch (error: any) {
        if(error.code === 11000) {
            return { message: "duplicate key error" }
        }
        next(error)
    }
}

const getActiveCategory =  async ( next: NextFunction )=> {
    try {
        const categoryObj = await Category.find({ 
            status: true
        })
        // .where('status').equals(true)
        return categoryObj
        } catch (error) {
        next(error)
    }
}

const getAllCategory = async (next:NextFunction)=> {
    try {
        const category =  await Category.find()
        console.log(category)
        if(category){
            console.log(category)
                return category
            }else {
                return { message: "unauthorized category", status: 401 }
            }
    } catch (err) {
            next(err)
    }
}

const updateCategory = async ( id:any, requestObject: any , next: NextFunction )=> {
    try {
        const categoryObj = await Category.findByIdAndUpdate(id,requestObject, {"new":true})
        console.log(categoryObj, "update")  
        if(categoryObj)
        return categoryObj
        else return { message: `no data found for id ${id}` }
    } catch (error) {
        next(error)
    }
}

const deleteCategory = async ( id: any, next: NextFunction )=> {
    try {
        const categoryObj = await Category.findByIdAndDelete(id)
        console.log(categoryObj)
        if(categoryObj) 
        return categoryObj
        else return { message: `no data found for id ${id}` }
    } catch (error) {
        next(error)
    }
}

export { addCategory, getAllCategory, updateCategory, deleteCategory, getActiveCategory}