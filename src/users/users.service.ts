import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [{ id: 1, name: 'vinu', place: 'delhi' }];

  create(createUserDto: CreateUserDto) {
    this.users.push(createUserDto);
    return ` ${createUserDto.name} new user added`;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((users) => users.id === id);
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const userObject = this.users.findIndex((user) => user.id === id);
    this.users[userObject] = updateUserDto;
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    this.users = this.users.filter((user) => user.id != id);
    return `User deleted`;
  }
}
