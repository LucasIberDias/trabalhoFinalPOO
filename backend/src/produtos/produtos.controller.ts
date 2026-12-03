import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProdutosService } from './produtos.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

// Recusa ids não numéricos (ex.: /produtos/abc) com 400 em português
const idPipe = new ParseIntPipe({
  exceptionFactory: () => new BadRequestException('O id deve ser numérico'),
});

@ApiTags('produtos')
@Controller('produtos') // prefixo das rotas: /produtos
export class ProdutosController {
  constructor(private produtos: ProdutosService) {}

  @Get()
  listar() {
    return this.produtos.listar();
  }

  @Get(':id')
  buscarUm(@Param('id', idPipe) id: number) {
    return this.produtos.buscarUm(id);
  }

  @Post()
  criar(@Body() dados: CreateProdutoDto) {
    return this.produtos.criar(dados);
  }

  @Delete(':id')
  remover(@Param('id', idPipe) id: number) {
    return this.produtos.remover(id);
  }
}
