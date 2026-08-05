import { ApolloClient, InMemoryCache, ApolloLink, Observable, HttpLink } from '@apollo/client';
import { INITIAL_CATEGORIES } from '../data/foodItems';
import { NetworkMode } from '../types';

let currentNetworkMode: NetworkMode = 'success';
let customEndpointUrl = 'https://countries.trevorblades.com/graphql';

// Active listeners to trigger re-renders when simulation mode changes
const listeners: Array<() => void> = [];

export const setNetworkMode = (mode: NetworkMode, endpoint?: string) => {
  currentNetworkMode = mode;
  if (endpoint) {
    customEndpointUrl = endpoint;
  }
  listeners.forEach(fn => fn());
};

export const subscribeNetworkMode = (listener: () => void) => {
  listeners.push(listener);
  return () => {
    const idx = listeners.indexOf(listener);
    if (idx !== -1) listeners.splice(idx, 1);
  };
};

export const getNetworkMode = () => currentNetworkMode;
export const getCustomEndpointUrl = () => customEndpointUrl;

// Custom Apollo Link that handles simulated responses (success, loading, error) or delegates to HTTP
const customLink = new ApolloLink((operation) => {
  return new Observable((observer) => {
    const mode = currentNetworkMode;

    if (mode === 'loading') {
      // Keep observer pending to simulate indefinite or long loading state
      const timer = setTimeout(() => {
        // Do nothing, leave loading
      }, 100000);
      return () => clearTimeout(timer);
    }

    if (mode === 'error') {
      // Simulate GraphQL error or Network error
      const timer = setTimeout(() => {
        observer.error(new Error('GraphQL Query Error: Unable to fetch food categories from server (500 Internal Error)'));
      }, 700);
      return () => clearTimeout(timer);
    }

    if (mode === 'custom') {
      // Forward to custom HttpLink
      const httpLink = new HttpLink({ uri: customEndpointUrl });
      const sub = httpLink.request(operation, () => new Observable())?.subscribe({
        next: (data) => observer.next(data),
        error: (err) => observer.error(err),
        complete: () => observer.complete(),
      });
      return () => sub?.unsubscribe();
    }

    // Default 'success' mode: simulate realistic 800ms API network latency and return categories data
    const timer = setTimeout(() => {
      observer.next({
        data: {
          categories: INITIAL_CATEGORIES,
        },
      });
      observer.complete();
    }, 850);

    return () => clearTimeout(timer);
  });
});

export const apolloClient = new ApolloClient({
  link: customLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'network-only',
    },
    query: {
      fetchPolicy: 'network-only',
    },
  },
});

