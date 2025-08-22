import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import * as fs from 'fs';

@Catch(BadRequestException)
export class RequestErrorFileDelete implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    const getFiles = (files: Express.Multer.File[] | unknown | undefined) => {
      if (!files) return [];
      if (Array.isArray(files)) return files;
      return Object.values(files);
    };

    const filePaths = getFiles(request.files || [request.file]);

    for (const file of filePaths) {
      if (file?.path) {
        fs.unlink(file.path, (err) => {
          if (err) {
            return err;
          }
        });
      }
    }
    response.status(status).json(exception.getResponse());
  }
}
