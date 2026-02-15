import { Module } from "@nestjs/common";
import { RickMortyClient } from "./rickmorty.client";

@Module({
  providers: [RickMortyClient],
  exports: [RickMortyClient],
})
export class RickMortyModule {}
