import { CoreModule } from "./core/core.module";
import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { APP_GUARD } from "@nestjs/core";
import { ExampleModule } from "./modules/example/example.module";

@Module({
  imports: [
    CoreModule,
    ExampleModule
  ],
  controllers: [AppController],
  providers: [
    // Comment in the below line to enable Auth across the whole application
    // set the desired guard as useClass to use it
    // { provide: APP_GUARD, useClass: AccessTokenGuard },
    AppService
  ],
})
export class AppModule {}
