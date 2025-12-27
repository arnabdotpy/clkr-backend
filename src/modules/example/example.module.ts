import { Module } from '@nestjs/common';
import { RepositoryModule } from 'src/common/base-repository/base-repository.module';
import { ExampleController } from './example.controller';
import { ExampleService } from './example.service';
import { Example, ExampleSchema } from './schema/example.schema';

@Module({
    imports: [
        RepositoryModule.forFeature([{ name: Example.name, schema: ExampleSchema }]),
      ],
      controllers: [ExampleController],
      providers: [ExampleService],
      exports: [ExampleService],
})
export class ExampleModule {}
