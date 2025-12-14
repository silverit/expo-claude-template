import React from "react";
import helper from "utils/helper";
import {
  isNumber,
  set,
  get,
  isFunction,
  isEqual,
  isEmpty,
  round,
  assign,
  isString,
} from "lodash";

interface LoaderFunc {
  (opts: { page: number; limit: number; [key: string]: any }): Promise<any>;
}
interface TypeInitialParams {
  type?: string; // infinity | ""
  page?: number;
  limit?: number;
  [key: string]: any;
}
interface TypeConfig {
  initialParams?: TypeInitialParams;
  loader?: LoaderFunc;
  onSearch?: (key: string, value: any) => void;
  onChangeFilter?: (filters: object, sorter: object, columns?: any) => void;
}
interface TypeUsePaginationReturn {
  items: any[];
  page: number;
  limit: number;
  total: number;
  isLoading: boolean;
  errors?: any;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
  onLoadPage: (page: number) => void;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onChangePage: (page: number) => void;
  onSearch: (key: string, value: any) => void; // custom action
  onReload: (conf?: any) => void;
  onRefresh: () => void;
  submit: (payload: { [key: string]: any }) => void;
}
interface TypeUsePagination {
  (config?: TypeConfig): TypeUsePaginationReturn;
}
/**
 *
 * @param { initialParams: <PlainObject>, loader: <AsyncFunction> } config
 * @returns { items, page, total, isLoading, errors, hasPreviousPage, hasNextPage, onLoadPage, onPreviousPage, onNextPage, onChangePage } PaginationModel
 */

const INITIAL_START_PAGE = 1;

const usePagination: TypeUsePagination = (config: TypeConfig = {}) => {
  const _ref = React.useRef({ firstLoad: true });
  const ref: any = React.useRef({});
  const [limit, $limit] = React.useState(
    get(config, "initialParams.limit", 10)
  );
  const enableInitialParams = get(config, "enableInitialParams", false);

  const type = get(config, "initialParams.type", "");
  const [items, $items] = React.useState([]);
  const [page, $page] = React.useState(
    get(config, "initialParams.page", INITIAL_START_PAGE)
  );
  if (enableInitialParams) {
    React.useEffect(() => {
      const page = get(config.initialParams, "page", INITIAL_START_PAGE);
      const limit = get(config.initialParams, "limit", 10);
      if (_ref.current.firstLoad) {
        _ref.current.firstLoad = false;
      } else {
        dataLoader({ page, limit });
      }
    }, [JSON.stringify(config.initialParams)]);
  }
  const [total, $total] = React.useState(0);
  const [isLoading, $isLoading] = React.useState(
    get(config, "initialParams.isLoading") ?? true
  );

  const [errors, $errors] = React.useState(null);
  assign(ref.current, {
    items,
    $items,
    page,
    $page,
    limit,
    $limit,
    total,
    $total,
    isLoading,
    $isLoading,
    errors,
    $errors,
  });
  const dataLoader = async (opts: any = {}) => {
    try {
      if (!isLoading) {
        $isLoading(true);
      }
      const { loader } = config;
      const { page: oPage, limit: oLimit, reload: oReload, ...opt } = opts;

      if (isFunction(loader)) {
        const reload = oReload ?? false;
        const page = oPage ?? ref.current.page;
        const limit = oLimit ?? ref.current.limit;
        const payload = {
          page,
          limit,
          ...opt,
        };

        const res = await loader(payload);
        const total = get(res, "total", 0);
        if (!isEqual(ref.current.total, total)) {
          ref.current.$total(total);
        }
        if (!isEqual(ref.current.page, page)) {
          ref.current.$page(page);
        }
        if (!isEqual(ref.current.limit, limit)) {
          ref.current.$limit(limit);
        }
        const newErrors = get(res, "errors", null);
        if (!isEmpty(newErrors)) {
          ref.current.$errors(newErrors);
        }
        const newItems = get(res, "data", []);

        if (type === "infinity" && !reload) {
          ref.current.$items([...ref.current.items, ...newItems]);
        } else {
          ref.current.$items(newItems);
        }

        $isLoading(false);
      }
    } catch (errors: any) {
      $errors(errors);
      $isLoading(false);
    }
  };
  const hasNextPage =
    ref.current.page < round(total / ref.current.limit + 0.5, 0);
  const hasPreviousPage = ref.current.page > INITIAL_START_PAGE;
  const onLoadPage = (page: number) => {
    const limit = get(config, "limit") || ref.current.limit;
    console.log("onLoadPage", page, limit, isLoading);
    if (!isLoading) {
      dataLoader({ page, limit });
    }
  };
  const onNextPage = () => {
    if (hasNextPage) {
      onLoadPage(ref.current.page + 1);
    }
  };
  const onPreviousPage = () => {
    if (hasPreviousPage) {
      onLoadPage(ref.current.page - 1);
    }
  };
  const onChangePage = (page: number) => {
    if (page > ref.current.page) {
      onNextPage();
    } else if (page < ref.current.page) {
      onPreviousPage();
    }
  };
  const onSearch = (keyPath: string, value: any) => {
    const config = { page: INITIAL_START_PAGE, reload: true };
    set(config, keyPath, value);
    dataLoader(config);
  };
  const onReload = (conf?: any) => {
    ref.current.$page(INITIAL_START_PAGE);
    const limit = get(config, "limit") || ref.current.limit;
    dataLoader({ page: INITIAL_START_PAGE, limit, reload: true, ...conf });
  };
  const onRefresh = () => {
    return dataLoader();
  };
  const submit = (payload: { [key: string]: any }) => {
    dataLoader({ ...payload, page: INITIAL_START_PAGE, reload: true });
  };
  return {
    items,
    page,
    limit,
    total,
    isLoading,
    errors,
    hasPreviousPage,
    hasNextPage,
    onLoadPage,
    onPreviousPage,
    onNextPage,
    onChangePage,
    onSearch,
    onReload,
    onRefresh,
    submit,
  };
};

export default usePagination;
