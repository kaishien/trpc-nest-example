import { Module } from "@nestjs/common";
import { RickMortyModule } from "../../integrations/rickmorty/rickmorty.module";
import { MetaService } from "./meta.service";

@Module({
  imports: [RickMortyModule],
  providers: [MetaService],
  exports: [MetaService],
})
export class MetaModule {}
