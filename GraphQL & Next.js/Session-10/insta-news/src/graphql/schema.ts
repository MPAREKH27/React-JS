import {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLString,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull,
  graphql,
} from "graphql";

export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

export const samplePosts: Post[] = [
  {
    id: "1",
    title: "Breakthrough in AI Hardware Architecture Promises 10x Efficiency",
    content: "Researchers at leading technology institutes have announced a novel neuromorphic chip design that drastically cuts energy consumption for large language model inference. The chip utilizes analog in-memory computing to execute matrix multiplications in parallel with minimal thermodynamic waste. Early benchmarks demonstrate real-time speech and vision processing running on low-power mobile devices without sacrificing accuracy.",
    author: "Elena Rostova",
    createdAt: "2026-08-04T07:15:00Z",
  },
  {
    id: "2",
    title: "Global Renewable Energy Storage Grid Hits Historic Milestone",
    content: "The worldwide transition to clean power achieved a major breakthrough today as grid-scale battery storage capacity surpassed 1 Terawatt-hour globally. Next-generation sodium-ion and iron-air battery technologies have slashed installation costs by 40% over the past two years, enabling regional grids to reliably bridge solar and wind power intermittency during peak demand hours.",
    author: "Marcus Vance",
    createdAt: "2026-08-03T18:30:00Z",
  },
  {
    id: "3",
    title: "James Webb Telescope Discovers Atmospheres on Earth-Sized Exoplanets",
    content: "Astrophysicists analyzing spectroscopic data from the James Webb Space Telescope have detected atmospheric water vapor, carbon dioxide, and sulfur dioxide surrounding two planets in the TRAPPIST-1 system. The findings mark the most detailed atmospheric characterization to date for terrestrial worlds situated in a star's habitable zone, igniting new hope for astrobiology.",
    author: "Dr. Aris Thorne",
    createdAt: "2026-08-02T12:00:00Z",
  },
];

const PostType = new GraphQLObjectType({
  name: "Post",
  description: "News article or post item in Insta News",
  fields: {
    id: { type: new GraphQLNonNull(GraphQLID) },
    title: { type: new GraphQLNonNull(GraphQLString) },
    content: { type: new GraphQLNonNull(GraphQLString) },
    author: { type: new GraphQLNonNull(GraphQLString) },
    createdAt: { type: new GraphQLNonNull(GraphQLString) },
  },
});

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    posts: {
      type: new GraphQLList(PostType),
      resolve() {
        return samplePosts;
      },
    },
    post: {
      type: PostType,
      args: { id: { type: GraphQLID } },
      resolve(_parent, args) {
        return samplePosts.find((p) => p.id === args.id);
      },
    },
  },
});

export const schema = new GraphQLSchema({
  query: RootQuery,
});

export async function executeGraphQLQuery(query: string, variables?: Record<string, any>) {
  return graphql({
    schema,
    source: query,
    variableValues: variables,
  });
}
