import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'http://localhost:4000/graphql', // or local schema file
  documents: ['src/**/*.graphql', '!src/lib/gql/**'],
  generates: {
    'src/lib/gql/': {
      preset: 'client', // creates ready-to-use typed documents
      plugins: [],
    },
  },
};

export default config;
