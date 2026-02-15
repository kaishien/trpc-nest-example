import { Injectable } from "@nestjs/common";
import {
  type EndpointsResponse,
  type MetaService as MetaServiceContract,
} from "@repo/api-contract";
import { RickMortyClient } from "../../integrations/rickmorty/rickmorty.client";

@Injectable()
export class MetaService implements MetaServiceContract {
  constructor(private readonly rickMortyClient: RickMortyClient) {}

  async getEndpoints(): Promise<EndpointsResponse> {
    const response = await this.rickMortyClient.fetchEndpoints();
    const data = response.data as {
      character?: string;
      location?: string;
      episode?: string;
      characters?: string;
      locations?: string;
      episodes?: string;
    };

    return {
      character: data.character ?? data.characters ?? "",
      location: data.location ?? data.locations ?? "",
      episode: data.episode ?? data.episodes ?? "",
    };
  }
}
