import type { PageServerLoad } from './$types';
import { client } from '$lib/graphql/client';
import { HelloDocument as HELLO_QUERY } from '$lib/gql/graphql';
import type { HelloQuery } from '$lib/gql/graphql'; // generated type

export const load: PageServerLoad = async () => {
  const data = await client.request<HelloQuery>(HELLO_QUERY);
  return { hello: data.hello, time: data.time };
};