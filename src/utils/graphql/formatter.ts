import { get, map } from "utils/lodash";

export const formatWeighingGroups = (items: any) => {
  const weighingGroups = items || [];
  const chunks = [];
  for (let i = 0; i < weighingGroups.length; i += 5) {
    chunks.push(
      map(weighingGroups.slice(i, i + 5), (item) => item?.node || item)
    );
  }
  return chunks;
};

export const flattenNode = (items: any) => {
  return map(items, (item) => item?.node || item);
};
