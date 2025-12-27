import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    UseGuards,
    Request,
  } from "@nestjs/common";
  import { AllowUnauthorizedAccess } from "src/common/decorators/unauth-access.decorator";
import { ExampleService } from "./example.service";
import { UpdateExampleDto } from "./dto/update-example.dto";
import { CreateExampleDto } from "./dto/create-example.dto";
  
  @Controller("example")
  export class ExampleController {
    constructor(private readonly exampleService: ExampleService) {}
  
    @Post()
    create(@Body() createDto: CreateExampleDto) {
      return this.exampleService.create(createDto);
    }
  
    @Get()
    findAll() {
      return this.exampleService.findAll();
    }
  
    @Patch(":id")
    update(@Param("id") id: string, @Body() updateDto: UpdateExampleDto) {
      return this.exampleService.update(id, updateDto);
    }
  
    @Delete(":id")
    remove(@Param("id") id: string) {
      return this.exampleService.remove(id);
    }
  }
  