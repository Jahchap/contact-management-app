import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contact.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact) private repo: Repository<Contact>
  ) {}

  async create(data: Partial<Contact>) {
    const c = this.repo.create(data);
    return this.repo.save(c);
  }

  async findForUser(userId: string, query: any, isAdmin: boolean) {
    const take = Math.min(parseInt(query.limit ?? '10', 10), 50);
    const skip = parseInt(query.offset ?? '0', 10);
    const sortBy = (query.sortBy || 'createdAt') as keyof Contact;
    const order: 'ASC' | 'DESC' =
      String(query.order || 'DESC').toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    const search = String(query.search || '').trim();

    const qb = this.repo
      .createQueryBuilder('c')
      .leftJoinAndSelect('c.owner', 'owner')
      .take(take)
      .skip(skip)
      .orderBy(`c.${sortBy}`, order);

    if (!isAdmin) qb.andWhere('owner.id = :uid', { uid: userId });
    if (search) {
      qb.andWhere(
        '(c.name ILIKE :q OR c.email ILIKE :q)',
        { q: `%${search}%` }
        
        // `to_tsvector('english', c.name || ' ' || coalesce(c.email, '')) @@ plainto_tsquery(:q)`,
        // { q: search },
        
        // `c.search_vector @@ to_tsquery('english', :q)`,
        // { q: `${search}:*` }, 
        
        // 'c.search_vector @@ plainto_tsquery(:q)',
        // { q: search }
      );
    }

    const [items, total] = await qb.getManyAndCount();
    return { items, total, take, skip };
  }

  async findOneForUser(id: string, userId: string, isAdmin: boolean) {
    const contact = await this.repo.findOne({
      where: { id },
      relations: ['owner'],
    });
    if (!contact) throw new NotFoundException('Contact not found');
    if (!isAdmin && contact?.owner?.id !== userId)
      throw new NotFoundException('Contact not found');
    return contact;
  }

  async update(
    id: string,
    dto: Partial<Contact>,
    userId: string,
    isAdmin: boolean,
  ) {
    const contact = await this.findOneForUser(id, userId, isAdmin);
    Object.assign(contact, dto);
    return this.repo.save(contact);
  }

  async remove(id: string, userId: string, isAdmin: boolean) {
    const contact = await this.findOneForUser(id, userId, isAdmin);
    // const deleted = await this.repo.softDelete(id); // Must contact must have delete column to use softDelete
    await this.repo.remove(contact);
    return { success: true, contact };
  }
}
