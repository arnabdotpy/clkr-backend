import * as process from "node:process";
import { memoryUsage } from "node:process";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { PpContextService } from "./core/services/context.service";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { ValidationPipe, VersioningType } from "@nestjs/common";
import { ResponseTransformerInterceptor } from "./common/interceptors/http-response.interceptor";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";
import helmet from "@fastify/helmet";
import fastifyCsrf from "@fastify/csrf-protection";
import corsConfig from "./config/cors.config";
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );

  app.enableCors(corsConfig);
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: "1",
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      validateCustomDecorators: true,
    })
  );

  app.useGlobalInterceptors(app.get(ResponseTransformerInterceptor));
  app.useGlobalFilters(app.get(HttpExceptionFilter));

  PpContextService.context = app;
  const config = new DocumentBuilder()
    .setTitle("NestJS Boilerplate V2")
    .setDescription("NestJS Boilerplate V2")
    .setVersion("1.0")
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/api", app, document);

  const port = app.get<ConfigService>(ConfigService).get("port") || 3000;

  await app.register(fastifyCsrf);
  await app.register(helmet);
  await app.listen(port, "0.0.0.0");

  process.on("unhandledRejection", (reason, p) => {
    console.error(
      "urgent: Unhandled Rejection at: Promise ",
      p,
      " reason: ",
      reason
    );
    console.log("Memory Snapshot", memoryUsage.rss());
  });

  process.on("uncaughtException", (err) => {
    console.error("urgent: Uncaught Exception ====>> ", err);
    console.log("Memory Snapshot", memoryUsage.rss());
  });

  console.log(`App listening on port ${port}`);
}

bootstrap();
