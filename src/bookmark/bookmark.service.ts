import { Injectable } from '@nestjs/common';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Bookmark } from './entities/bookmark.entity';

@Injectable()
export class BookmarkService {

  constructor(
    @InjectRepository(Bookmark)
    private readonly bookmarkRepository: Repository<Bookmark>,
  ) {}

  // The create method is used to add a new bookmark.
  // It accepts a CreateBookmarkDto object and returns a string indicating the action.
  // The actual implementation of saving the bookmark to the database is not shown here.

  create(createBookmarkDto: CreateBookmarkDto) {
    const bookmark = this.bookmarkRepository.create(createBookmarkDto);
    return this.bookmarkRepository.save(bookmark);
  }

  findAll() {
    return this.bookmarkRepository.find();
  }

  findOne(id: number) {
    return this.bookmarkRepository.findOneBy({ id });
  }

  update(id: number, updateBookmarkDto: UpdateBookmarkDto) {
    return this.bookmarkRepository.update(id, updateBookmarkDto);
  }

  remove(id: number) {
    return this.bookmarkRepository.delete(id);
  }
}
