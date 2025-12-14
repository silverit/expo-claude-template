import client, { builder } from "utils/graphql";
import { IDefinition } from "types/utils/graphql";
import { isNull, get, set, omit } from "utils/lodash";
import helper from "utils/helper";
import { match } from "utils/renderPropsComposer";
export default class BaseService {
  name: any;
  collection: any;
  static DEFINITION: IDefinition;
  getBaseQuery(selections: string) {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getBaseQuery(selections, defs);
  }
  getFindQuery(selections: string) {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getFindQuery(selections, defs);
  }
  getParamsQueryOnly() {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getParamsQueryOnly(defs);
  }
  getUpdateQuery(selections: string) {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getUpdateQuery(selections, defs);
  }
  getCreateQuery(selections: string) {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getCreateQuery(selections, defs);
  }
  getDeleteQuery(selections: string) {
    const defs = (this.constructor as typeof BaseService).DEFINITION;
    return builder.getDeleteQuery(selections, defs);
  }
  getCustomGQL(query: string) {
    return builder.getCustomGQL(query);
  }

  buildOptions(options: any = {}) {
    const normalizedOptions = helper.normalizeParams(options);
    let result = {
      ...(get(options, "fetchPolicy") && {
        fetchPolicy: get(options, "fetchPolicy"),
      }),
    };
    if (!!normalizedOptions.token) {
      set(
        result,
        "context.headers.Authorization",
        `Bearer ${normalizedOptions.token}`
      );
      result = omit(result, "token");
    }
    if (
      !normalizedOptions.variables &&
      !!omit(options, ["token", "fetchPolicy", "log"])
    ) {
      set(result, "variables", {
        ...omit(options, ["token", "fetchPolicy", "log"]),
      });
    }
    return result;
  }
  pickParams(params: any, totalCount?: number) {
    const result = {
      hasNextPage: get(params, "hasNextPage"),
      hasPreviousPage: get(params, "hasPreviousPage"),
      startCursor: get(params, "startCursor"),
      endCursor: get(params, "endCursor"),
      totalCount: totalCount,
    };

    return result;
  }
  handleCustomResponse(res: any, paths: object) {
    let result = res;

    const path = get(paths, `DATA`);
    const pathParams = get(paths, `PARAMS`);
    const pathError = get(paths, `ERRORS`);
    if (!!pathParams)
      result = {
        ...result,
        params: this.pickParams(get(res, pathParams), get(res, "totalCount")),
      };
    if (!!path && !!get(result, path))
      result = { ...result, data: get(res, path) };
    if (!!pathError && !!get(result, pathError))
      result = { ...result, errors: get(res, pathError) };
    return result;
  }
  handleResponse(res: any, gqlAction: string) {
    let result = res;

    const defs = (this.constructor as typeof BaseService).DEFINITION;
    const path = get(defs, `GQL_RESPONSE_DATA_PATH.${gqlAction}`);
    const pathParams = get(defs, `GQL_RESPONSE_DATA_PATH.PARAMS`);
    const pathTotalCount: any = get(defs, `GQL_RESPONSE_DATA_PATH.TOTAL_COUNT`);
    if (!!pathParams)
      result = {
        ...result,
        params: this.pickParams(get(res, pathParams), get(res, pathTotalCount)),
      };
    if (!!path && !!get(result, path))
      result = { ...result, data: get(res, path) };
    return result;
  }
  async id(id: string, selections: string = "") {
    const query = this.getBaseQuery(selections);
    if (isNull(query)) return false;
    return this.handleResponse(
      await client.query({ query, variables: { id } }),
      "BASE"
    );
  }
  async find(options: any = {}, selections: string = "") {
    try {
      const log = get(options, "log", false);
      let query = null;
      const queryParamsOnly = get(options, "queryParamsOnly", false);
      if (!!queryParamsOnly) {
        query = this.getParamsQueryOnly();
      } else {
        query = this.getFindQuery(selections);
      }
      if (log) {
        console.log("query", query);
        console.log("options", options);
        console.log("selections", selections);
      }
      if (isNull(query)) return false;
      const opts = this.buildOptions(options);
      return this.handleResponse(
        await client.query({ query, ...opts }),
        "FIND"
      );
    } catch (error) {
      console.log({ error });
      return { error };
    }
  }
  async create(options: any = {}, selections: string = "") {
    try {
      const defs = (this.constructor as typeof BaseService).DEFINITION;
      const query = this.getCreateQuery(selections);
      if (isNull(query)) return false;
      const opts = this.buildOptions(options);
      return this.handleResponse(
        await client.mutate({ mutation: query, ...opts }),
        "CREATE"
      );
    } catch (error) {
      console.log({ error });
      return { error };
    }
  }
  async update(options: any = {}, selections: string = "") {
    try {
      const query = this.getUpdateQuery(selections);
      if (isNull(query)) return false;
      const opts = this.buildOptions(options);
      return this.handleResponse(
        await client.mutate({ mutation: query, ...opts }),
        "UPDATE"
      );
    } catch (error) {
      console.log({ error });
      return { error };
    }
  }
  async delete(options: any = {}, selections: string = "") {
    try {
      const query = this.getDeleteQuery(selections);
      if (isNull(query)) return false;
      const opts = this.buildOptions(options);
      // console.log("opts", opts);
      return this.handleResponse(
        await client.mutate({ mutation: query, ...opts }),
        "DELETE"
      );
    } catch (error) {
      console.log({ error });
      return { error };
    }
  }
  async custom(options: any = {}, customQuery: string) {
    try {
      const log = get(options, "log", false);

      const query = this.getCustomGQL(customQuery);

      if (isNull(query)) return false;
      const {
        typeQL = "query",
        PATH_RESPONSE = {},
        ...customOptions
      } = options;
      const opts = this.buildOptions(customOptions);
      if (log) {
        console.log("query", customQuery);
        console.log("opts", JSON.stringify(opts));
      }
      const resultCustomResponse = // console.log("customQuery", customQuery, { opts });
        this.handleCustomResponse(
          await match(
            {
              isTrue: typeQL === "mutation",
              value: async () => {
                try {
                  return await client.mutate({ mutation: query, ...opts });
                } catch (errors) {
                  return { errors };
                }
              },
            },
            {
              isTrue: typeQL === "query",
              value: async () => {
                try {
                  return await client.query({ query, ...opts });
                } catch (errors) {
                  return { errors };
                }
              },
            }
          )(),
          PATH_RESPONSE
        );
      // console.log("resultCustomResponse", resultCustomResponse);
      return resultCustomResponse;
    } catch (error) {
      console.log({ error });
      return { error };
    }
  }
}
