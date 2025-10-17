import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

const client = new ApolloClient({
  link: new HttpLink({
      uri: 'http://localhost:3000/api/graphql',
    }),
  cache: new InMemoryCache(),
  ssrMode: typeof window === 'undefined',
  // Disable streaming features
  defaultOptions: {
    watchQuery: {
      nextFetchPolicy: 'cache-first',
    },
  },
});

export default client;