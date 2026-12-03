import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';

@Injectable()
export class CategoriasService {
  // O Nest entrega o PrismaService pronto no construtor (injeção de dependência)
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.categoria.findMany({ orderBy: { nome: 'asc' } });
  }

  async buscarUm(id: number) {
    const categoria = await this.prisma.categoria.findUnique({ where: { id } });
    if (!categoria) {
      // Virar 404 na resposta HTTP é trabalho do Nest, não nosso
      throw new NotFoundException(`Categoria ${id} não encontrada`);
    }
    return categoria;
  }

  async criar(dados: CreateCategoriaDto) {
    const jaExiste = await this.prisma.categoria.findUnique({
      where: { nome: dados.nome },
    });
    if (jaExiste) {
      throw new ConflictException(`Já existe a categoria "${dados.nome}"`); // 409
    }
    return this.prisma.categoria.create({ data: dados });
  }

  async remover(id: number) {
    await this.buscarUm(id); // reaproveita a verificação (404)

    // Sem esta checagem o banco recusa o DELETE (chave estrangeira) e a API
    // devolveria 500. Avisamos o motivo com 409, igual em produtos.
    const totalProdutos = await this.prisma.produto.count({
      where: { categoriaId: id },
    });
    if (totalProdutos > 0) {
      throw new ConflictException(
        `A categoria ${id} possui produtos cadastrados e não pode ser removida`,
      ); // 409
    }

    return this.prisma.categoria.delete({ where: { id } });
  }
}
