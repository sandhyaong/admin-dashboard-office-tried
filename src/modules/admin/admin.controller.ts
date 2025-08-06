import { NextFunction, Request, Response } from "express";
import { AdminModel, ErrorObject } from "../../models";
import * as adminService from "./admin.service";
import { JWTHelper } from "../../helpers";

interface err extends ErrorObject, AdminModel {}

const registerAdminUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userReq = mapUserObj(req.body);
  const user: AdminModel | any = await adminService.addUser(userReq, next);
  if (user?.message) res.status(400).json({ message: user.message });
  else if (user) res.status(201).send(mapUserObj(user));
};


const login =async (req:Request, res: Response, next: NextFunction) => {  
  const { email, password, activeSession} = req.body;
  if(await adminService.authenticateUser({email, password})){
    const user:AdminModel|any = (await adminService.authenticateUser({email, password}))
    if (user?.message) res.status(user.status ?? 400).json({ message: user.message });
    else if (user) {
      const jwtHelper = new JWTHelper()
      const token = jwtHelper.createToken(user._id, !activeSession)
      res.status(200).send({user:mapLoginUserObj(user), token});
    } 
  }
}

const getUserProfile = async(req: Request, res: Response, next: NextFunction)=> {
    const uid = req.headers.id;
  if(uid && typeof uid === "string"){
    const user: err | undefined  = await adminService.getUserById(uid, next)
    if(user?.message) res.status(user.status ?? 400).json({ message: user.message });
    else if(user) res.status(200).send({user:mapUserObj(user)});
  }
}

export { registerAdminUser, login, getUserProfile };


function mapUserObj(userObject: AdminModel): AdminModel{
  const {fullName, email, password } = userObject
  return {fullName, email, password }
}

function mapLoginUserObj(userObject: AdminModel): AdminModel{
  const {fullName, email, password } = userObject
  return {fullName, email }
}