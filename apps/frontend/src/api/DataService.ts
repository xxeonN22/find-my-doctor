/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CancelablePromise } from "../core/CancelablePromise";
import { OpenAPI } from "../core/OpenAPI";
import { request as __request } from "../core/request";
export class DataService {
  /**
   * Fetches available valid values of an enum `name` and it's translation in `locale`
   * **NOTE**: For `locale` use IETF BCP 47 language tags (e.g. for Slovak locale use sk_SK)
   *
   * @returns any Returns enum values with translation
   * @throws ApiError
   */
  public static getDataEnum(): CancelablePromise<
    Array<{
      value: string;
      locale: string;
    }>
  > {
    return __request(OpenAPI, {
      method: "GET",
      url: "/data/enum/{name}/{locale}",
      errors: {
        400: `Bad request`,
        404: `Empty array if the enum was not found or some encountered some other error. Returns Slovak translation if the specified \`locale\` was not found`,
      },
    });
  }
}
