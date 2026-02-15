import { initTRPC } from "@trpc/server";
import { z } from "zod";

const pagingInfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().nullable(),
  prev: z.string().nullable(),
});

const charactersListInputSchema = z.object({
  page: z.number().int().min(1).default(1),
  name: z.string().optional(),
  status: z.enum(["alive", "dead", "unknown"]).optional(),
  species: z.string().optional(),
});

const episodesListInputSchema = z.object({
  page: z.number().int().min(1).default(1),
  name: z.string().optional(),
  episode: z.string().optional(),
});

const locationsListInputSchema = z.object({
  page: z.number().int().min(1).default(1),
  name: z.string().optional(),
  type: z.string().optional(),
  dimension: z.string().optional(),
});

export type PagingInfo = z.infer<typeof pagingInfoSchema>;
export type CharactersListInput = z.infer<typeof charactersListInputSchema>;
export type EpisodesListInput = z.infer<typeof episodesListInputSchema>;
export type LocationsListInput = z.infer<typeof locationsListInputSchema>;

export type CharacterCard = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  originName: string;
  locationName: string;
};

export type EpisodeCard = {
  id: number;
  name: string;
  code: string;
  airDate: string;
  charactersCount: number;
};

export type LocationCard = {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residentsCount: number;
};

export type CharactersListResponse = {
  pageInfo: PagingInfo;
  items: CharacterCard[];
};

export type EpisodesListResponse = {
  pageInfo: PagingInfo;
  items: EpisodeCard[];
};

export type LocationsListResponse = {
  pageInfo: PagingInfo;
  items: LocationCard[];
};

export type EndpointsResponse = {
  character: string;
  location: string;
  episode: string;
};

export type HomeOverviewResponse = {
  characters: CharacterCard[];
  episodes: EpisodeCard[];
  locations: LocationCard[];
};

export interface MetaService {
  getEndpoints(): Promise<EndpointsResponse>;
}

export interface CharactersService {
  list(input: CharactersListInput): Promise<CharactersListResponse>;
}

export interface EpisodesService {
  list(input: EpisodesListInput): Promise<EpisodesListResponse>;
}

export interface LocationsService {
  list(input: LocationsListInput): Promise<LocationsListResponse>;
}

export type TrpcContext = {
  requestId: string | null;
  services: {
    meta: MetaService;
    characters: CharactersService;
    episodes: EpisodesService;
    locations: LocationsService;
  };
};

const t = initTRPC.context<TrpcContext>().create();

const publicProcedure = t.procedure;
const router = t.router;

export const appRouter = router({
  health: router({
    status: publicProcedure.query(() => ({
      status: "ok",
      timestamp: new Date().toISOString(),
    })),
  }),
  meta: router({
    endpoints: publicProcedure.query(({ ctx }) => ctx.services.meta.getEndpoints()),
  }),
  characters: router({
    list: publicProcedure
      .input(charactersListInputSchema.default({ page: 1 }))
      .query(({ ctx, input }) => ctx.services.characters.list(input)),
  }),
  episodes: router({
    list: publicProcedure
      .input(episodesListInputSchema.default({ page: 1 }))
      .query(({ ctx, input }) => ctx.services.episodes.list(input)),
  }),
  locations: router({
    list: publicProcedure
      .input(locationsListInputSchema.default({ page: 1 }))
      .query(({ ctx, input }) => ctx.services.locations.list(input)),
  }),
  home: router({
    overview: publicProcedure.query(async ({ ctx }) => {
      const [characters, episodes, locations] = await Promise.all([
        ctx.services.characters.list({ page: 1 }),
        ctx.services.episodes.list({ page: 1 }),
        ctx.services.locations.list({ page: 1 }),
      ]);

      return {
        characters: characters.items.slice(0, 6),
        episodes: episodes.items.slice(0, 6),
        locations: locations.items.slice(0, 6),
      };
    }),
  }),
});

export type AppRouter = typeof appRouter;
