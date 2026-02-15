import { computed, withAsyncData, wrap } from "@reatom/core";
import { trpc } from "./trpc";

type HealthResponse = { status: string; timestamp: string };

const healthResource = computed(async () => {
  return await wrap(trpc.health.status.query());
}, "healthResource").extend(
  withAsyncData({
    initState: { status: "loading", timestamp: "" } satisfies HealthResponse,
  }),
);

const endpointsResource = computed(async () => {
  return await wrap(trpc.meta.endpoints.query());
}, "endpointsResource").extend(
  withAsyncData({
    initState: {
      character: "",
      episode: "",
      location: "",
    },
  }),
);

const overviewResource = computed(async () => {
  return await wrap(trpc.home.overview.query());
}, "overviewResource").extend(
  withAsyncData({
    initState: {
      characters: [],
      episodes: [],
      locations: [],
    },
  }),
);

const charactersListResource = computed(async () => {
  return await wrap(trpc.characters.list.query({ page: 1, name: "rick" }));
}, "charactersListResource").extend(
  withAsyncData({
    initState: {
      pageInfo: {
        count: 0,
        pages: 0,
        next: null,
        prev: null,
      },
      items: [],
    },
  }),
);

export const healthStatus = computed(
  () => (healthResource.ready() ? healthResource.data().status : "loading"),
  "healthStatus",
);

export const endpointsData = computed(
  () => (endpointsResource.ready() ? endpointsResource.data() : null),
  "endpointsData",
);

export const overviewCounts = computed(
  () => {
    if (!overviewResource.ready()) {
      return { characters: 0, episodes: 0, locations: 0 };
    }

    const overview = overviewResource.data();
    return {
      characters: overview.characters.length,
      episodes: overview.episodes.length,
      locations: overview.locations.length,
    };
  },
  "overviewCounts",
);

export const charactersPreview = computed(
  () => {
    if (!charactersListResource.ready()) {
      return [];
    }

    return charactersListResource.data().items.slice(0, 6);
  },
  "charactersPreview",
);

export const episodesPreview = computed(
  () => (overviewResource.ready() ? overviewResource.data().episodes : []),
  "episodesPreview",
);

export const locationsPreview = computed(
  () => (overviewResource.ready() ? overviewResource.data().locations : []),
  "locationsPreview",
);

export const pageError = computed(
  () => {
    const error =
      healthResource.error() ??
      endpointsResource.error() ??
      overviewResource.error() ??
      charactersListResource.error();

    return error ? error.message : null;
  },
  "pageError",
);
