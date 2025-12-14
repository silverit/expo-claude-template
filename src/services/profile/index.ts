import BaseService from "services/base";
import { builder } from "utils/graphql";
import { PROFILE_SELECTION } from "utils/graphql/query";

class ProfileService extends BaseService {
  static override DEFINITION = builder.createDefinition({
    name: "profile",
    baseSelection: PROFILE_SELECTION,
  });
}

const Instance = new ProfileService();
export default Instance;
