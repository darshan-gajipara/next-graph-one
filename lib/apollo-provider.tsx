'use client';
import { ApolloProvider } from '@apollo/client/react';
import { PropsWithChildren } from 'react';
import client from './apollo-client';

export function ApolloWrapper({ children }: PropsWithChildren) {
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}