import { SetMetadata } from "@nestjs/common";

export const SetRequiredScope = (scope: string) =>
  SetMetadata("requiredScope", scope);
