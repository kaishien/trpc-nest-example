import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { NestFactory } from "@nestjs/core";
import { appRouter } from "@repo/api-contract";
import { AppModule } from "./app.module";
import { TrpcService } from "./trpc/trpc.service";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const trpcService = app.get(TrpcService);
  const expressApp = app.getHttpAdapter().getInstance();

  expressApp.use(
    "/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext: (opts) => trpcService.createContext(opts),
    }),
  );

  await app.listen(process.env.PORT ?? 3002);
}
bootstrap();
