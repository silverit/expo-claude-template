import { get } from "utils/lodash";
import { gql, DocumentNode } from "@apollo/client";
import { IDefinition } from "types/utils/graphql";
import renderPropsComposer from "../renderPropsComposer";
const getQuery = (selections: string, defs: object, type: string) => {
  const SHAPE_QUERY = get(defs, `GQL_SHAPE_QUERY.${type}`) || "";
  const findSelection = selections || get(defs, "baseSelection") || "";
  try {
    const shapeQuerySelection = SHAPE_QUERY.replace(
      /{{ selections }}/g,
      findSelection.trim()
    );
    return shapeQuerySelection;
  } catch (error: any) {
    console.error("Builder getQuery\n", { message: error?.message ?? "" });
  }
};
export default {
  createDefinition: (definition: IDefinition) => {
    const name = get(definition, "name") || "";
    const totalCount = get(definition, "totalCount", true);
    const GQL_SHAPE_QUERY = get(definition, "GQL_SHAPE_QUERY") || {};
    const GQL_ACTIONS = get(definition, "GQL_ACTIONS") || {};
    const GQL_RESPONSE_DATA_PATH =
      get(definition, "GQL_RESPONSE_DATA_PATH") || {};
    return {
      paramSelection: `
        pageInfo {
          hasNextPage
          hasPreviousPage
          startCursor
          endCursor
        }
        ${totalCount ? "totalCount" : ""}
      `,
      ...definition,
      GQL_SHAPE_QUERY: {
        BASE: `{{ selections }}`,
        FIND: `edges {
          node {
            {{ selections }}
          }
        }`,
        CREATE: `records {
          {{ selections }}
        }
        `,
        UPDATE: `records {
          {{ selections }}
        }
        `,
        ...GQL_SHAPE_QUERY,
      },
      GQL_ACTIONS: {
        FIND: `${name}sCollection`,
        CREATE: `insertInto${name}sCollection`,
        UPDATE: `update${name}sCollection`,
        ...GQL_ACTIONS,
      },
      GQL_RESPONSE_DATA_PATH: {
        FIND: `data.${name}sCollection.edges`,
        PARAMS: `data.${name}sCollection.pageInfo`,
        TOTAL_COUNT: `data.${name}sCollection.totalCount`,
        CREATE: `data.insertInto${name}sCollection.records`,
        UPDATE: `data.update${name}sCollection.records`,
        ...GQL_RESPONSE_DATA_PATH,
      },
    };
  },

  getBaseQuery: (
    selections: string,
    defs: IDefinition | object
  ): DocumentNode | null => {
    const baseQuery = get(defs, "baseQuery") || "";
    const baseSelection = getQuery(selections, defs, "BASE");
    if (!baseQuery || !baseSelection) {
      console.warn(`getBaseQuery ${baseQuery}: check definition`);
      return null;
    }
    const query = `
    query ${baseQuery} ($id: String!) {
            ${baseQuery}(id: $id) {
                ${baseSelection}
                ${selections}
            }
        }
    `;
    // console.log(`query ${baseQuery}\n`, `@query builder`, query);
    return gql`
      ${query}
    `;
  },
  getParamsQueryOnly: (defs: IDefinition | object): DocumentNode | null => {
    const name = get(defs, "nameInput") || get(defs, "name") || "";
    const paramSelection = get(defs, "paramSelection") || "";
    const query = `
      query ${name}sCollection($first: Int, $last: Int, $offset: Int, $before: Cursor, $after: Cursor, $filter: ${name}sFilter, $orderBy: [${name}sOrderBy!] ) {
        ${name}sCollection(first: $first, last: $last, offset: $offset, before: $before, after: $after, filter: $filter, orderBy: $orderBy) {
          ${paramSelection}
        }
      }
    `;
    console.log("query", query);
    return gql`
      ${query}
    `;
  },
  getFindQuery: (
    selections: string,
    defs: IDefinition | object
  ): DocumentNode | null => {
    const findQuery = get(defs, "GQL_ACTIONS.FIND") || "";
    // Ưu tiên sử dụng selections nếu được cung cấp
    // Nếu không có selections, sử dụng GQL_SELECTIONS.FIND từ định nghĩa
    // Nếu cả hai đều không có, sử dụng baseSelection từ định nghĩa
    // Cuối cùng, nếu không có gì được cung cấp, sử dụng chuỗi rỗng
    const findSelection = getQuery(selections, defs, "FIND");
    const paramSelection = get(defs, "paramSelection") || "";
    const name = get(defs, "nameInput") || get(defs, "name") || "";

    if (!findQuery || !findSelection || !name) {
      console.warn("@findQuery", findQuery);
      console.warn("@findSelection", findSelection);
      console.warn("@name", name);
      console.warn(`getFindQuery of ${name}: check definition of ${name}`);
      return null;
    }
    const query = `
        query ${findQuery}($first: Int, $last: Int, $offset: Int, $before: Cursor, $after: Cursor, $filter: ${name}sFilter, $orderBy: [${name}sOrderBy!] ) {
            ${findQuery}(first: $first, last: $last, offset: $offset, before: $before, after: $after, filter: $filter, orderBy: $orderBy) {
                ${findSelection}
                ${paramSelection}
            }
        }
    `;

    console.log(`MODEL ${name}\n`, `[find] @query builder`, query);
    return gql`
      ${query}
    `;
  },
  getCreateQuery: (
    selections: string,
    defs: IDefinition | object
  ): DocumentNode | null => {
    const createQuery = get(defs, "GQL_ACTIONS.CREATE") || "";
    const createSelection =
      getQuery(selections, defs, "CREATE") ||
      getQuery(selections, defs, "BASE");
    const name = get(defs, "nameInput") || get(defs, "name") || "";

    if (!createQuery || !createSelection || !name) {
      console.warn(`getCreateQuery of ${name}: check definition of ${name}`);
      return null;
    }

    const query = `
            mutation ${createQuery}($objects: [${name}sInsertInput!]!) {
                ${createQuery}(objects: $objects) {
                    ${createSelection}
                }
            }
        `;
    console.log(`MODEL ${name}\n`, `[create] @query builder`, query);
    return gql`
      ${query}
    `;
  },
  getDeleteQuery: (
    selections: string,
    defs: IDefinition | object
  ): DocumentNode | null => {
    const deleteQuery = get(defs, "GQL_ACTIONS.DELETE") || "";
    const deleteSelection =
      getQuery(selections, defs, "DELETE") ||
      getQuery(selections, defs, "BASE");
    const name = get(defs, "nameInput") || get(defs, "name") || "";

    if (!deleteQuery || !deleteSelection || !name) {
      console.warn(`getDeleteQuery of ${name}: check definition of ${name}`);
      return null;
    }
    const query = `
              mutation ${deleteQuery}($id: String!) {
                  ${deleteQuery}(id: $id) {
                      ${deleteSelection}
                  }
              }
          `;
    // console.log(`MODEL ${name}\n`, `[delete]@query builder`, query);
    return gql`
      ${query}
    `;
  },

  getDeactivateQuery: () => {},
  getUpdateQuery: (
    selections: string,
    defs: IDefinition | object
  ): DocumentNode | null => {
    const updateQuery = get(defs, "GQL_ACTIONS.UPDATE") || "";
    const updateSelection = getQuery(selections, defs, "UPDATE");
    const name = get(defs, "nameInput") || get(defs, "name") || "";

    if (!updateQuery || !updateSelection || !name) {
      console.warn(`getUpdateQuery of ${name}: check definition of ${name}`);
      return null;
    }
    const query = `
            mutation ${updateQuery}($set: ${name}sUpdateInput!, $filter: ${name}sFilter) {
                ${updateQuery}(set: $set, filter: $filter) {
                    ${updateSelection}
                }
            }
        `;
    console.log(`MODEL ${name}\n`, `[update] @query builder`, query);
    return gql`
      ${query}
    `;
  },

  // BUILD CUSTOM QUERIES
  getUpdateUserProfileQuery: (
    selections: string,
    defs: IDefinition | object
  ) => {
    const updateQuery = get(defs, "GQL_ACTIONS.UPDATE") || "";
    const updateSelection = getQuery(selections, defs, "UPDATE");
    if (!updateQuery || !updateSelection) {
      console.warn(
        `getUpdateUserProfileQuery: check definition of updateQuery and baseSelection`
      );
      return null;
    }
    return gql`
            mutation ${updateQuery}($input: UpdateUserProfileInput!) {
                ${updateQuery}(input: $input) {
                    ${updateSelection}
                    ${selections}
                }
            }
        `;
  },
  getCustomGQL: (shapeQuery: string) => {
    return gql`
      ${shapeQuery}
    `;
  },
};
