import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
  Observable,
} from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import { ErrorLink } from "@apollo/client/link/error";
import { get, isFunction, isArray, isObject } from "utils/lodash";
import supabase from "utils/supabase/client";
import * as Sentry from "@sentry/react-native";
import { VERSION } from "hooks/useLocalStorage";
import AsyncStorage from "@react-native-async-storage/async-storage";

// GraphQL endpoint
const GRAPHQL_ENDPOINT = `${process.env.EXPO_PUBLIC_GRAPHQL_SUPABASE_URL}`;

// HTTP Link
const httpLink = new HttpLink({
  uri: GRAPHQL_ENDPOINT,
});

// Auth Link
const authLink = new SetContextLink(async (prevContext) => {
  try {
    const access_token = await AsyncStorage.getItem(
      `@app::authToken::${VERSION}`
    );
    const authToken = access_token ? JSON.parse(access_token)?.value : null;

    return {
      headers: {
        ...prevContext.headers,
        apikey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
        authorization: authToken ? `Bearer ${authToken}` : "",
      },
    };
  } catch (error) {
    console.error("Error getting auth token:", error);
    Sentry.captureException(error);
    return {
      headers: {
        ...prevContext.headers,
      },
    };
  }
});

// Error Link - Phải return Observable, không phải Promise
const errorLink = new ErrorLink(({ error, operation, forward }) => {
  // Check for GraphQL errors with auth issues
  if (error && "errors" in error) {
    const graphQLErrors = (error as any).errors;

    for (const err of graphQLErrors || []) {
      if (err.extensions?.code === "FORBIDDEN" || err.message.includes("JWT")) {
        // Return Observable để retry
        return new Observable((observer) => {
          (async () => {
            try {
              const {
                data: { session },
                error: refreshError,
              } = await supabase.auth.refreshSession();

              if (refreshError || !session) {
                throw refreshError || new Error("No session");
              }

              // Update context with new token
              const oldHeaders = operation.getContext().headers;
              operation.setContext({
                headers: {
                  ...oldHeaders,
                  authorization: `Bearer ${session.access_token}`,
                },
              });

              // Retry operation
              const subscriber = {
                next: observer.next.bind(observer),
                error: observer.error.bind(observer),
                complete: observer.complete.bind(observer),
              };

              forward(operation).subscribe(subscriber);
            } catch (e) {
              console.error("Auth refresh failed:", e);
              observer.error(e);
            }
          })();
        });
      }
    }
  }

  // Log network errors (không return gì = return void)
  if (error && !("errors" in error)) {
    Sentry.captureException(error);
    console.error("Network error:", JSON.stringify(error));
  }
});

// Apollo Client
const apolloClient = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          profilesCollection: {
            keyArgs: ["filter", "orderBy"],
            merge(existing: any, incoming: any, { args }: { args: any }) {
              if (!existing || args?.first === 0) {
                return incoming;
              }
              return {
                ...incoming,
                edges: [...(existing.edges || []), ...(incoming.edges || [])],
              };
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: "cache-and-network",
      errorPolicy: "all",
    },
    query: {
      fetchPolicy: "network-only",
      errorPolicy: "all",
    },
  },
});

export const resetApolloCache = async () => {
  await apolloClient.clearStore();
};

export { default as builder } from "./builder";

export const handleResponse = ({
  res,
  onSuccess,
  onFail,
}: {
  res: any;
  onSuccess?: () => void;
  onFail?: () => void;
}) => {
  if (!!get(res, "data")) {
    isFunction(onSuccess) && onSuccess?.();
  }
  if (!!get(res, "error")) {
    isFunction(onFail) && onFail?.();
  }
};

export const getField = (data: any, name: string) => {
  const fieldEdgeData = get(data, `${name}.edges`);
  if (isArray(fieldEdgeData)) {
    return fieldEdgeData.map((item: any) => get(item, "node") || item);
  }
  const fieldNodeData = get(data, `${name}.node`);
  if (isObject(fieldNodeData)) {
    return fieldNodeData;
  }
  return get(data, name);
};

export * from "./formatter";
export default apolloClient;
