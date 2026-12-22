import { Response } from "express";
import uploader from "../utils/uploader";
import { IUserReq } from "../utils/interface";
import response from "../utils/response";

export default {
  async single(req: IUserReq, res: Response) {
    if (!req.file) {
      return response.error(res, null, "File is not exist.")
    }

    try {
      const result = await uploader.uploadSingle(
        req.file as Express.Multer.File,
      );

      response.success(res, result, "Success upload a file.")
    } catch(error) {
      response.error(res, error, "Failed upload a file.")
    }
  },
  async multiple(req: IUserReq, res: Response) {
    if (!req.files || req.files.length == 0) {
      return response.error(res,  null, "Files is not exist.")
    }

    try {
      const result = await uploader.uploadMultiple(
        req.files as Express.Multer.File[],
      );

      response.success(res, result, "Success upload files.")
    } catch(error) {
      response.error(res, error, "Failed upload files.")
    }
  },
  async remove(req: IUserReq, res: Response) {
    try {
      const { fileUrl } = req.body as { fileUrl: string };
      const result = await uploader.remove(fileUrl);

      response.success(res, result, "Success remove file.")
    } catch(error) {
      response.error(res, error, "Failed remove file.")
    }
  },
};
