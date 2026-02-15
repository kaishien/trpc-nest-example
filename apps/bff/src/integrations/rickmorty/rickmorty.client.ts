import { Injectable } from "@nestjs/common";

// ── Types matching the Rick & Morty API shape ──

export interface ApiResponse<T> {
  data: T;
  status: number;
  statusMessage: string;
}

export interface Info<T> {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  } | null;
  results: T | null;
}

export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: { name: string; url: string };
  location: { name: string; url: string };
  image: string;
  episode: string[];
  url: string;
  created: string;
}

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
}

export interface Endpoints {
  characters: string;
  locations: string;
  episodes: string;
}

export type CharacterFilter = {
  page?: number;
  name?: string;
  status?: string;
  species?: string;
};

export type EpisodeFilter = {
  page?: number;
  name?: string;
  episode?: string;
};

export type LocationFilter = {
  page?: number;
  name?: string;
  type?: string;
  dimension?: string;
};

const BASE_URL = "https://rickandmortyapi.com/api";

@Injectable()
export class RickMortyClient {
  private readonly cacheTtlMs = 30_000;
  private readonly maxRetries = 3;
  private readonly responseCache = new Map<
    string,
    { expiresAt: number; data: unknown }
  >();
  private readonly inFlight = new Map<string, Promise<unknown>>();

  async fetchCharacters(
    filters: CharacterFilter,
  ): Promise<ApiResponse<Info<Character[]>>> {
    return this.request<Info<Character[]>>("character", filters);
  }

  async fetchEpisodes(
    filters: EpisodeFilter,
  ): Promise<ApiResponse<Info<Episode[]>>> {
    return this.request<Info<Episode[]>>("episode", filters);
  }

  async fetchLocations(
    filters: LocationFilter,
  ): Promise<ApiResponse<Info<Location[]>>> {
    return this.request<Info<Location[]>>("location", filters);
  }

  async fetchEndpoints(): Promise<ApiResponse<Endpoints>> {
    return this.request<Endpoints>("");
  }

  async fetchCharacterById(
    id: number,
  ): Promise<ApiResponse<Character>> {
    return this.request<Character>(`character/${id}`);
  }

  async fetchEpisodeById(
    id: number,
  ): Promise<ApiResponse<Episode>> {
    return this.request<Episode>(`episode/${id}`);
  }

  async fetchLocationById(
    id: number,
  ): Promise<ApiResponse<Location>> {
    return this.request<Location>(`location/${id}`);
  }

  private async request<T>(
    resource: string,
    query: Record<string, unknown> = {},
  ): Promise<ApiResponse<T>> {
    const url = resource
      ? new URL(`${BASE_URL}/${resource}`)
      : new URL(BASE_URL);

    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, `${value}`);
      }
    }

    const cacheKey = url.toString();

    const cached = this.responseCache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data as ApiResponse<T>;
    }

    const ongoing = this.inFlight.get(cacheKey);
    if (ongoing) {
      return (await ongoing) as ApiResponse<T>;
    }

    const promise = this.fetchWithRetry<T>(url)
      .then((response) => {
        this.responseCache.set(cacheKey, {
          expiresAt: Date.now() + this.cacheTtlMs,
          data: response,
        });
        return response;
      })
      .finally(() => {
        this.inFlight.delete(cacheKey);
      });

    this.inFlight.set(cacheKey, promise);
    return (await promise) as ApiResponse<T>;
  }

  private async fetchWithRetry<T>(url: URL): Promise<ApiResponse<T>> {
    let lastStatus = 500;

    for (let attempt = 0; attempt < this.maxRetries; attempt += 1) {
      const response = await fetch(url);
      lastStatus = response.status;

      if (response.ok) {
        const data = (await response.json()) as T;
        return {
          data,
          status: response.status,
          statusMessage: response.statusText,
        };
      }

      const isRetryable = response.status === 429 || response.status >= 500;
      if (!isRetryable || attempt === this.maxRetries - 1) {
        throw new Error(`Rick & Morty API request failed: ${response.status}`);
      }

      const delayMs = 250 * 2 ** attempt;
      await this.sleep(delayMs);
    }

    throw new Error(`Rick & Morty API request failed: ${lastStatus}`);
  }

  private sleep(ms: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }
}
