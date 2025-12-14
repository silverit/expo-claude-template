import * as Yup from "yup";
import { isEmpty } from "utils/lodash";
import { NumberSchema } from "yup";

/**
 * Extended Yup validation schemas with custom methods
 */

declare module "yup" {
  interface NumberSchema {
    /**
     * Transform empty values to 0
     * Useful for optional number fields that should default to 0
     *
     * @example
     * yup.number().numberZero()
     */
    numberZero(): NumberSchema;
  }
}

Yup.addMethod<NumberSchema>(Yup.number, "numberZero", function () {
  return this.transform((value) => {
    return isEmpty(value) ? 0 : value;
  });
});

// Re-export all Yup methods
export * from "yup";
export default Yup;
