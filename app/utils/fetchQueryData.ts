const END_POINT = process.env.WP_GRAPHQL_URL ?? "";

export const fetchQueryData = async (query: string) => {
  const params = {
    query,
  };

  const response = await fetch(END_POINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
    cache: "no-store"
  });

  const { data } = await response.json();

  return data;
};
