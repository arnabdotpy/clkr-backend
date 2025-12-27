import { HttpModule } from "@nestjs/axios";
import { Global, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { HttpConfigService } from "src/config/http.config.service";
import { MongoDBConfigService } from "src/config/mongodb.config.service";
import { HttpUtilService } from "src/common/http-utils/http-util.service";
import configuration from "../config/env.config";
import { HttpExceptionFilter } from "src/common/filters/http-exception.filter";
import { ResponseTransformerInterceptor } from "src/common/interceptors/http-response.interceptor";
import { PpLoggerService } from "src/common/logger/logger.service";

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
      envFilePath: ".env",
    }),
    HttpModule.registerAsync({
      imports: [ConfigModule],
      useClass: HttpConfigService,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        return new MongoDBConfigService(configService).createMongooseOptions();
      },
      inject: [ConfigService],
      // useClass: MongoDBConfigService,
    }),
  ],
  providers: [
    HttpUtilService,
    HttpExceptionFilter,
    ResponseTransformerInterceptor,
    PpLoggerService,
  ],
  exports: [HttpUtilService, PpLoggerService],
})
export class CoreModule {}
