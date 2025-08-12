import { GraphQLClient, gql } from 'graphql-request';

export const endpoint = import.meta.env.VITE_GRAPHQL_URL ?? 'http://localhost:4000/graphql';
export const client = new GraphQLClient(endpoint);