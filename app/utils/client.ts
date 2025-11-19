import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const client = new ApolloClient({
  ssrMode: true,
  link: new HttpLink({
    uri: process.env.WP_GRAPHQL_URL,
    fetch,
  }),
  cache: new InMemoryCache(),
});

export default client;
