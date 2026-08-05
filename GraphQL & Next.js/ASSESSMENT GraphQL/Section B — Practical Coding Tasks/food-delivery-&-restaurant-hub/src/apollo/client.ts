import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

export function createApolloClient(ssrMode = false, initialState = null) {
  return new ApolloClient({
    ssrMode,
    link: new HttpLink({
      uri: 'https://graphqlzero.almansi.me/api',
    }),
    cache: new InMemoryCache().restore(initialState || {}),
  });
}

export const apolloClient = createApolloClient();
