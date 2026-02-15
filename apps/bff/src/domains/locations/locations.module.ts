import { Module } from "@nestjs/common";
import { RickMortyModule } from "../../integrations/rickmorty/rickmorty.module";
import { LocationsService } from "./locations.service";

@Module({
  imports: [RickMortyModule],
  providers: [LocationsService],
  exports: [LocationsService],
})
export class LocationsModule {}
