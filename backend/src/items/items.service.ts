import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './entities/item.entity';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private readonly itemsRepository: Repository<Item>,
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async create(createItemDto: CreateItemDto): Promise<Item> {
    const { categoryId, ...rest } = createItemDto;
    const item = this.itemsRepository.create(rest);
    
    if (categoryId) {
      const category = await this.categoriesRepository.findOne({ where: { id: categoryId } });
      if (category) {
        item.category = category;
      }
    }
    
    return this.itemsRepository.save(item);
  }

  async findAll(query?: { search?: string; categoryId?: number }): Promise<Item[]> {
    const qb = this.itemsRepository.createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category');

    if (query?.search) {
      qb.andWhere('item.name LIKE :search', { search: `%${query.search}%` });
    }

    if (query?.categoryId) {
      qb.andWhere('category.id = :categoryId', { categoryId: query.categoryId });
    }

    qb.orderBy('item.createdDate', 'DESC');
    return qb.getMany();
  }

  async findOne(id: number): Promise<Item> {
    const item = await this.itemsRepository.findOne({
      where: { id },
      relations: { category: true },
    });
    if (!item) {
      throw new NotFoundException(`Barang dengan ID ${id} tidak ditemukan`);
    }
    return item;
  }

  async update(id: number, updateItemDto: UpdateItemDto): Promise<Item> {
    const item = await this.findOne(id);
    const { categoryId, ...rest } = updateItemDto;
    
    this.itemsRepository.merge(item, rest);
    
    if (categoryId !== undefined) {
      if (categoryId === null) {
        item.category = null;
      } else {
        const category = await this.categoriesRepository.findOne({ where: { id: categoryId } });
        item.category = category || null;
      }
    }
    
    return this.itemsRepository.save(item);
  }

  async remove(id: number): Promise<void> {
    const item = await this.findOne(id);
    await this.itemsRepository.remove(item);
  }

  async getMetrics() {
    const totalBarang = await this.itemsRepository.count();
    const totalKategori = await this.categoriesRepository.count();
    
    const stokMenipis = await this.itemsRepository.count({
      where: {
        stock: LessThan(20),
      },
    });

    const stokHabis = await this.itemsRepository.count({
      where: {
        stock: 0,
      },
    });

    return {
      totalBarang,
      totalKategori,
      stokMenipis,
      stokHabis,
    };
  }
}
