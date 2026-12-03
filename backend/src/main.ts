import { NestFactory } from '@nestjs/core';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // joga fora campos que não estão no DTO
      forbidNonWhitelisted: true, // e avisa quando isso acontece
      transform: true, // converte "5" em 5 quando o DTO pede number
      // Monta a lista de mensagens, traduzindo o aviso de campo não permitido
      exceptionFactory: (erros) =>
        new BadRequestException(
          erros.flatMap((erro) =>
            Object.entries(erro.constraints ?? {}).map(([regra, mensagem]) =>
              regra === 'whitelistValidation'
                ? `O campo "${erro.property}" não é permitido`
                : mensagem,
            ),
          ),
        ),
    }),
  );

  // Documentação: http://localhost:3000/api
  const config = new DocumentBuilder()
    .setTitle('API de Controle de Estoque')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup('api', app, () =>
    SwaggerModule.createDocument(app, config),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
