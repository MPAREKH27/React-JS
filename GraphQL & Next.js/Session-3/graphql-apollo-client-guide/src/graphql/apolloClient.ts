import { ApolloClient, InMemoryCache, ApolloLink, Observable, FetchResult, HttpLink } from '@apollo/client';
import { initialRestaurants, initialProducts, initialMovies } from '../data/mockData';

export interface GraphQLSimulatorSettings {
  delayMs: number;
  shouldFail: boolean;
  errorMessage: string;
}

let globalSimulatorSettings: GraphQLSimulatorSettings = {
  delayMs: 300,
  shouldFail: false,
  errorMessage: 'Failed to fetch GraphQL data: Server returned 500 Internal Error.'
};

export const setSimulatorSettings = (settings: Partial<GraphQLSimulatorSettings>) => {
  globalSimulatorSettings = { ...globalSimulatorSettings, ...settings };
};

export const getSimulatorSettings = () => globalSimulatorSettings;

// Custom Apollo Link that supports controlled delay and error injection
const simulatedGraphQLCapabilitiesLink = new ApolloLink((operation, forward) => {
  const queryName = operation.operationName;

  return new Observable<FetchResult>((observer) => {
    const timer = setTimeout(() => {
      if (globalSimulatorSettings.shouldFail) {
        observer.error(new Error(globalSimulatorSettings.errorMessage));
        return;
      }

      let dataResult: any = {};

      if (queryName === 'GetRestaurants' || queryName === 'GetRestaurantsBasic' || queryName === 'GetRestaurantsFull') {
        dataResult = { restaurants: initialRestaurants };
      } else if (queryName === 'GetProducts') {
        dataResult = { products: initialProducts };
      } else if (queryName === 'GetMovies') {
        dataResult = { movies: initialMovies };
      } else {
        // Fallback check based on query text
        const queryStr = operation.query.loc?.source.body || '';
        if (queryStr.includes('restaurants')) {
          dataResult = { restaurants: initialRestaurants };
        } else if (queryStr.includes('products')) {
          dataResult = { products: initialProducts };
        } else if (queryStr.includes('movies')) {
          dataResult = { movies: initialMovies };
        }
      }

      observer.next({ data: dataResult });
      observer.complete();
    }, globalSimulatorSettings.delayMs);

    return () => clearTimeout(timer);
  });
});

export const apolloClient = new ApolloClient({
  link: simulatedGraphQLCapabilitiesLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          restaurants: {
            merge(_, incoming) {
              return incoming;
            }
          },
          products: {
            merge(_, incoming) {
              return incoming;
            }
          },
          movies: {
            merge(_, incoming) {
              return incoming;
            }
          }
        }
      }
    }
  })
});
