import {
  BadRequestException,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Put,
  VERSION_NEUTRAL,
} from "@nestjs/common";
import { AppService } from "./app.service";
import { AllowUnauthorizedAccess } from "./common/decorators/unauth-access.decorator";

@Controller({
  version: VERSION_NEUTRAL,
})
export class AppController {
  constructor(private readonly appService: AppService) {}

  @AllowUnauthorizedAccess()
  @Get("/healthcheck")
  getHello(): string {
    return this.appService.getHello();
  }

  @AllowUnauthorizedAccess()
  @Get("/")
  bhaiKyaKarRhaHaiTu(): string {
    return this.appService.getShark();
  }
}
