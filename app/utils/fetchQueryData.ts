import {cache} from 'react';

const END_POINT = process.env.WP_GRAPHQL_URL ?? "";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- untyped WordPress/GraphQL data (data layer kept unchanged)
export const fetchQueryData = cache(async (query: string, variables: Record<string, any> = {}) => {
  if(!END_POINT) throw new Error("WP_GRAPHQL_URL is not set");

  try{
    const response = await fetch(END_POINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({query, variables}),
      next: {revalidate: 300},
    });

    if(!response.ok){
      console.log("GraphQL fetch Failed");
      return null;
    }
  
    const json = await response.json();
  
    return json?.data ?? null;
  }
  catch(error){
    console.log(`Something went wrong - ${error}`);
    return null;
  }
});
