import { Injectable } from "@nestjs/common";
import { type TrpcContext } from "@repo/api-contract";
import { type CreateExpressContextOptions } from "@trpc/server/adapters/express";
import { CharactersService } from "../domains/characters/characters.service";
import { EpisodesService } from "../domains/episodes/episodes.service";
import { LocationsService } from "../domains/locations/locations.service";
import { MetaService } from "../domains/meta/meta.service";

@Injectable()
export class TrpcService {
  constructor(
    private readonly metaService: MetaService,
    private readonly charactersService: CharactersService,
    private readonly episodesService: EpisodesService,
    private readonly locationsService: LocationsService,
  ) {}

  createContext({ req }: CreateExpressContextOptions): TrpcContext {
    return {
      requestId: req.header("x-request-id") ?? null,
      services: {
        meta: this.metaService,
        characters: this.charactersService,
        episodes: this.episodesService,
        locations: this.locationsService,
      },
    };
  }
}
