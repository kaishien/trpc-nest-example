import { Injectable } from "@nestjs/common";
import {
  type CharactersListInput,
  type CharactersListResponse,
  type CharactersService as CharactersServiceContract,
} from "@repo/api-contract";
import { RickMortyClient } from "../../integrations/rickmorty/rickmorty.client";

@Injectable()
export class CharactersService implements CharactersServiceContract {
  constructor(private readonly rickMortyClient: RickMortyClient) {}

  async list(input: CharactersListInput): Promise<CharactersListResponse> {
    const response = await this.rickMortyClient.fetchCharacters({
      page: input.page,
      name: input.name,
      species: input.species,
      status: input.status,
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
      items: results.map((character) => ({
        id: character.id,
        name: character.name,
        status: character.status,
        species: character.species,
        image: character.image,
        originName: character.origin.name,
        locationName: character.location.name,
      })),
    };
  }
}
