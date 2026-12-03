import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TipoMovimentacao } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.movimentacao.findMany({
      orderBy: [{ criadoEm: 'desc' }, { id: 'desc' }], // mais recente primeiro
      include: { produto: { include: { categoria: true } } },
    });
  }

  criar(dados: CreateMovimentacaoDto) {
    // $transaction: se qualquer passo lançar erro, nada fica gravado
    return this.prisma.$transaction(async (tx) => {
      const produto = await tx.produto.findUnique({
        where: { id: dados.produtoId },
      });
      if (!produto) {
        throw new NotFoundException(
          `Produto ${dados.produtoId} não encontrado`,
        ); // 404
      }

      if (dados.tipo === TipoMovimentacao.ENTRADA) {
        await tx.produto.update({
          where: { id: produto.id },
          data: { quantidade: { increment: dados.quantidade } },
        });
      } else {
        // Só subtrai se ainda houver estoque suficiente (protege contra
        // duas saídas simultâneas deixarem o estoque negativo)
        const resultado = await tx.produto.updateMany({
          where: { id: produto.id, quantidade: { gte: dados.quantidade } },
          data: { quantidade: { decrement: dados.quantidade } },
        });
        if (resultado.count === 0) {
          throw new BadRequestException(
            `Estoque insuficiente. Disponível: ${produto.quantidade}, solicitado: ${dados.quantidade}`,
          ); // 400
        }
      }

      return tx.movimentacao.create({
        data: dados,
        include: { produto: { include: { categoria: true } } },
      });
    });
  }
}
