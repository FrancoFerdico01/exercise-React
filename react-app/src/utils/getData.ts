export function getData(resource: string): Promise<unknown> {
  return fetch(`https://dummyjson.com/${resource}`).then((response) =>
    response.json(),
  );
}