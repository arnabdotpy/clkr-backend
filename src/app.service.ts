import { Injectable } from "@nestjs/common";
import { ApmSpanAllMethods } from "./common/decorators/apm.decorator";

@ApmSpanAllMethods()
@Injectable()
export class AppService {
  constructor() {}
  
  getHello(): string {
    return "Server is Running";
  }
  
  getShark(): string {
    return `Bhai Kya Kar Rha Hai Tu [ https://media.tenor.com/q2eL6vNVKf4AAAAC/bhai-kya-kar-raha-hai-tu-ashneer-grover.gif ]`
  }
}