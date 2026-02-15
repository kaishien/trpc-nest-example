import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
  @Get()
  getInfo() {
    return {
      service: "bff",
      trpc: "/trpc",
    };
  }
}
