import { Module } from "@nestjs/common";
import { RickMortyModule } from "../../integrations/rickmorty/rickmorty.module";
import { EpisodesService } from "./episodes.service";

@Module({
  imports: [RickMortyModule],
  providers: [EpisodesService],
  exports: [EpisodesService],
})
export class EpisodesModule {}
