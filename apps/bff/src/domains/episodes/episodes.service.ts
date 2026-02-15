import { Injectable } from "@nestjs/common";
import {
  type EpisodesListInput,
  type EpisodesListResponse,
  type EpisodesService as EpisodesServiceContract,
} from "@repo/api-contract";
import { RickMortyClient } from "../../integrations/rickmorty/rickmorty.client";

@Injectable()
export class EpisodesService implements EpisodesServiceContract {
  constructor(private readonly rickMortyClient: RickMortyClient) {}

  async list(input: EpisodesListInput): Promise<EpisodesListResponse> {
    const response = await this.rickMortyClient.fetchEpisodes({
      page: input.page,
      name: input.name,
      episode: input.episode,
    });

    const info = response.data.info ?? {
      count: 0,
      pages: 0,
      next: null,
      prev: null,
    };
    const results = response.data.results ?? [];

    return {
      pageInfo: {
        count: info.count,
        pages: info.pages,
        next: info.next,
        prev: info.prev,
      },
      items: results.map((episode) => ({
        id: episode.id,
        name: episode.name,
        code: episode.episode,
        airDate: episode.air_date,
        charactersCount: episode.characters.length,
      })),
    };
  }
}
