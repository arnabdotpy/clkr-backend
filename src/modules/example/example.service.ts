import { Injectable, Inject } from "@nestjs/common";
import { BaseRepository } from "src/common/base-repository/types/base-repo.interface";
import { Params } from "src/common/base-repository/types/params.interface";
import { Example, ExampleDocument } from "./schema/example.schema";
import { CreateExampleDto } from "./dto/create-example.dto";
import { UpdateExampleDto } from "./dto/update-example.dto";

@Injectable()
export class ExampleService {
  constructor(
    @Inject(Example.name) private exampleRepo: BaseRepository<Example, ExampleDocument>
  ) {}

  async create(createExampleDto: CreateExampleDto): Promise<ExampleDocument> {
    return this.exampleRepo.create(createExampleDto);
  }

  async findAll(): Promise<ExampleDocument[]> {
    const params: Params<ExampleDocument> = {
      searchParams: {},
    };
    return this.exampleRepo.list(params);
  }

  async update(
    id: string,
    updateExampleDto: UpdateExampleDto
  ): Promise<ExampleDocument> {
    const params: Params<ExampleDocument> = {
      searchParams: {
        _id: id,
      },
    };
    return this.exampleRepo.findOneAndUpdate(params, updateExampleDto, {
      new: true,
    });
  }

  async remove(id: string): Promise<ExampleDocument> {
    const params = {
      searchParams: {
        _id: id,
      },
    };
    return this.exampleRepo.deleteOne(params);
  }
}
