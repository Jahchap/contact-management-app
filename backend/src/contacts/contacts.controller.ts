import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Req,
  Res,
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
import type { Response } from 'express';
import { Parser } from 'json2csv';
import { MailService } from '../mail/mail.service'

const storage = diskStorage({
  destination: (req, file, cb) => cb(null, path.join(process.cwd(), process.env.UPLOAD_DIR || 'uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const upload = cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('contacts')
export class ContactsController {
  constructor(
  private readonly contacts: ContactsService, 
  private readonly mail: MailService
) {}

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
      owner: { id: req.user.userId, email: req.user.email } as any,
    });
    
    const emailAddress = created.owner?.email || req.user.email
    if (emailAddress) {
      try {
        await this.mail.sendContactCreated(emailAddress, created.name);
      } catch(err) {
        console.log(err)
      }
    }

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
    const updated = await this.contacts.update(id, data, req.user.userId, isAdmin);
    
    const emailAddress = updated?.owner?.email// || req.user.email
    if (emailAddress) {
      try{
        await this.mail.sendContactCreated(emailAddress, updated.name, false);
      } catch(err) {
        console.log({err})
      }
    } 
    
    return updated
  }

  @Delete(':id')
  async remove(@Request() req, @Param('id') id: string) {
    const isAdmin = this.getIsAdmin(req.user);
    const deleted = await this.contacts.remove(id, req.user.userId, isAdmin);
    
    const contact = deleted?.contact
    const emailAddress = contact?.owner?.email// || req.user.email
    if (emailAddress) {
      try{
        await this.mail.sendContactDeleted(emailAddress, contact.name);
      } catch(err) {
        console.log({err})
      }
    } 
    return { success: true }
  }
  
  @Get('export/:format')
  async export(@Req() req, @Param('format') format: string, @Res({ passthrough: true }) res: Response): Promise<void> {
    try {
      const isAdmin = this.getIsAdmin(req.user);
      const { items } = await this.contacts.findForUser(req.user.userId, req.query, isAdmin);

      if (format === 'csv') {        
        const parser = new Parser({ fields: ['id', 'name', 'email', 'phone', 'createdAt'] });
        const csv = parser.parse(items);     
        res.header('Content-Type', 'text/csv');
        res.attachment('contacts.csv');
        
        // res.send(Buffer.from(csv));
        
        res.send(csv);
      }

      res.status(400).json({ error: 'Invalid format' });
    } catch (err) {
      res.status(500).send('Error exporting data');
    }
  }

  private getIsAdmin(user: any) {
    return user?.role === 'admin';
  }
}
