import {
  ConsoleLogger,
  ConsoleLoggerOptions,
  Injectable,
  Scope,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ApmSpanAllMethods } from "src/common/decorators/apm.decorator";

@ApmSpanAllMethods()
@Injectable()
export class PpLoggerService extends ConsoleLogger {
  // private readonly logsService: LogsService;
  constructor() {
    super();
  }

  log(message: string, context?: string) {
    super.log(message);
  }

  error(message: string, stack?: string, context?: string) {
    super.error(message);
  }

  warn(message: string, context?: string) {
    super.warn(message);
  }

  debug(message: string, context?: string) {
    super.debug(message);
  }

  verbose(message: string, context?: string) {
    super.verbose(message);
  }
}

export interface PpLogger extends PpLoggerService {}
