import { Injectable } from "@nestjs/common";
import {
  type LocationsListInput,
  type LocationsListResponse,
  type LocationsService as LocationsServiceContract,
} from "@repo/api-contract";
import { RickMortyClient } from "../../integrations/rickmorty/rickmorty.client";

@Injectable()
export class LocationsService implements LocationsServiceContract {
  constructor(private readonly rickMortyClient: RickMortyClient) {}

  async list(input: LocationsListInput): Promise<LocationsListResponse> {
    const response = await this.rickMortyClient.fetchLocations({
      page: input.page,
      name: input.name,
      type: input.type,
      dimension: input.dimension,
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
      items: results.map((location) => ({
        id: location.id,
        name: location.name,
        type: location.type,
        dimension: location.dimension,
        residentsCount: location.residents.length,
      })),
    };
  }
}
