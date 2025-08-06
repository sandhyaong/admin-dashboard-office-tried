import { NextFunction } from "express";
import { model } from "mongoose";
import { AdminModel } from "../../models";
import { compareSync } from "../../helpers"

const UserModel = model<AdminModel>('Admin')

const addUser = async(userObj: AdminModel, next: NextFunction)=> {
    try {
       const user =await new UserModel(userObj).save()
       return user
    } catch (error: any) {
        if(error.code === 11000) {
            return { message: "duplicate key error" }
        }
        next(error)
    }
}

const authenticateUser = async (userObj: AdminModel)=> {
    try {
        const verifiedUser =  await UserModel.findOne({ email: userObj.email })
        if(verifiedUser){
            if(compareSync(userObj.password as string,verifiedUser.password as string)){
                return verifiedUser as AdminModel
            }else {
                return { message: "unauthorized user", status: 401 }
            }
        } else return { message: "user not found", status: 404 }
    } catch (err) {
            console.log(err)
    }
}

const getUserById = async (id:string, next: NextFunction) => {
    try {
        const user = await UserModel.findById(id);
        if(user){
            return user as AdminModel
        } else {
            return { message: "user not found", status: 404 }
        }
    } catch (error) {
        next(error)
    }

}

export {addUser, authenticateUser, getUserById}