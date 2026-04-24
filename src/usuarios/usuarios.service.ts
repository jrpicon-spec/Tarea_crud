import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsuariosService {
  constructor(private readonly prismaUsuarios: PrismaService) {}
  
  create(data: CreateUsuarioDto) {
    return this.prismaUsuarios.usuario.create({data});
  }
  findAll() {
    return this.prismaUsuarios.usuario.findMany();
  }

  findOne(id: number) {
    return this.prismaUsuarios.usuario.findUnique({where: {id}});
  }

  update(id: number, updateUserDto: UpdateUsuarioDto) {
    return this.prismaUsuarios.usuario.update({where: {id}, data: updateUserDto});
  }

  remove(id: number) {
    return this.prismaUsuarios.usuario.delete({where: {id}});
  }
}
