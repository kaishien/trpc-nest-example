import { Module } from "@nestjs/common";
import { CharactersModule } from "../domains/characters/characters.module";
import { EpisodesModule } from "../domains/episodes/episodes.module";
import { LocationsModule } from "../domains/locations/locations.module";
import { MetaModule } from "../domains/meta/meta.module";
import { TrpcService } from "./trpc.service";

@Module({
  imports: [MetaModule, CharactersModule, EpisodesModule, LocationsModule],
  providers: [TrpcService],
  exports: [TrpcService],
})
export class TrpcModule {}
