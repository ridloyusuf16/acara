import { NextFunction, Response } from "express";
import { IUserReq } from "../utils/interface";
import response from "../utils/response";

export default (roles: string[]) => {
    return (req: IUserReq, res: Response, next: NextFunction) => {
        const role = req.user?.role;

        if(!role || !roles.includes(role)){
            return response.unauthorized(res, "Forbidden.")
        }

        next();
    };
}