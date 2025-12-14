export interface IDefinition {
  name: string;
  whereType?: string;
  nameInput?: string;
  baseQuery?: string;

  baseSelection?: string;
  paramSelection?: string;
  totalCount?: boolean;
  GQL_SHAPE_QUERY?: {
    BASE?: string;
    FIND?: string;
    CREATE?: string;
    UPDATE?: string;
    DELETE?: string;
  };
  GQL_ACTIONS?: {
    FIND?: string;
    CREATE?: string;
    UPDATE?: string;
    DELETE?: string;
  };
  GQL_RESPONSE_DATA_PATH?: {
    BASE?: string;
    PARAMS?: string;
    FIND?: string;
    CREATE?: string;
    UPDATE?: string;
    DELETE?: string;
  };
}
