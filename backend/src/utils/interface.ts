import { Request } from "express"
import { User } from "../models/user.model"
import { Types } from 'mongoose'

export interface IUserReq extends Request {
    user?: IUserToken
}

export interface IUserToken extends Omit<User, 
    "activationCode" | "password" |"isActive" | "username" | "email" | "profilPicture" | "fullName"
>{
    id?: Types.ObjectId
}