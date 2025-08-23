import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  Request,
  UploadedFile,
  UseGuards,
  UseFilters,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';
import { ContactsService } from './contacts.service';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreateContactDto } from './dto/create-contact.dto';
import { UpdateContactDto } from './dto/update-contact.dto';
import { imageValidationPipe } from '../common/utilities/file-validation-pipes';
import { RequestErrorFileDelete } from '../common/filters/request-error-file-delete.filter';

/*const storage = diskStorage({
  destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || 'uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});*/

const storage = diskStorage({
  destination: (req, file, cb) => {
    const myCb = cb(null, path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads'))
    return myCb
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const upload = cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('contacts')
export class ContactsController {
  constructor(private readonly contacts: ContactsService) {}

  @Post()
  @UseInterceptors(FileInterceptor('photo', { storage }))
  @UseFilters(RequestErrorFileDelete)
  async create(
    @Request() req,
    @Body() body: CreateContactDto,
    @UploadedFile(imageValidationPipe()) file?: Express.Multer.File,
  ) {
    const isAdmin = this.getIsAdmin(req.user);
    const photo = file ? `/uploads/${file.filename}` : undefined;
    const created = await this.contacts.create({
      ...body,
      photo,
      owner: { id: req.user.userId } as any,
    });

    return created;
  }

  @Get()
  async list(@Req() req) {
    const isAdmin = this.getIsAdmin(req.user);
    return this.contacts.findForUser(req.user.userId, req.query, isAdmin);
  }

  @Get(':id')
  async getOne(@Request() req, @Param('id') id: string) {
    const isAdmin = this.getIsAdmin(req.user);
    return this.contacts.findOneForUser(id, req.user.userId, isAdmin);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('photo', { storage }))
  @UseFilters(RequestErrorFileDelete)
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() body: UpdateContactDto,
    @UploadedFile(imageValidationPipe()) file?: Express.Multer.File,
  ) {
    const isAdmin = this.getIsAdmin(req.user);
    const data: any = { ...body };
    if (file) data.photo = `/uploads/${file.filename}`;
    return this.contacts.update(id, data, req.user.userId, isAdmin);
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const isAdmin = this.getIsAdmin(req.user);
    return this.contacts.remove(id, req.user.userId, isAdmin);
  }

  private getIsAdmin(user: any) {
    return user?.role === 'admin';
  }
}
