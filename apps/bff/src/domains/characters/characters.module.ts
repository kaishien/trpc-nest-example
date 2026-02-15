import { Module } from "@nestjs/common";
import { RickMortyModule } from "../../integrations/rickmorty/rickmorty.module";
import { CharactersService } from "./characters.service";

@Module({
  imports: [RickMortyModule],
  providers: [CharactersService],
  exports: [CharactersService],
})
export class CharactersModule {}
