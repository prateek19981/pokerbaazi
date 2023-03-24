import axios, { AxiosInstance } from 'axios'

import { config } from '@config'
import { SNACKBAR_STATUS, SnackbarStatus } from '@constants'

import { Sentry } from '@baazi-games/rn-services-sentry'
import { getDecodedToken, getFirebaseInstance } from '../../firebase-oauth/react-hooks/firebase-config'

import { APIError, getGeneralApiProblem } from './api-problem'
import {
  API_CONFIG,
  API_OK,
  API_RESPONSE_TYPE,
  API_TIMEOUT,
  MAX_RETRY,
  REFRESH_TOKEN_TIME,
  RETRY_APIS,
} from './api-constants'
import { ERROR_CODES, TOKEN_ERROR_CODES } from './api-error-code'
import { Device, getAppInstanceId } from '@utils'

const isUnauthorizedResponse = (res) => {
  return res?.error && res.error[0]?.code && TOKEN_ERROR_CODES.includes(res.error[0].code)
}

const responseTransformer = (res, transformResponse) => {
  if (typeof res === 'string' || res instanceof String) {
    try {
      res = JSON.parse(`${res}`)
      if (isUnauthorizedResponse(res)) {
        return res
      }
    } catch (e) {
      // String is not in JSON format
      // handling specific case when api call is success and response is in string and equals to 'Success'
      if (res === 'Success') {
        res = { status: 'success', response: {} }
      } else {
        // For other case throwing json parse error
        throw e
      }
    }
  }

  let transformedResponse = (transformResponse && ['success', 'ok'].includes(res?.status)) ? transformResponse(res) : res
  if (typeof transformedResponse === 'string' || transformedResponse instanceof String) {
    transformedResponse = JSON.parse(`${transformedResponse}`)
  }
  return res?.status === 'success' ? { ...transformedResponse, status: res?.status } : transformedResponse
}

interface Options {
  transformRequest?: FunctionTypeObject,
  transformResponse?: FunctionTypeObject,
  baseURL?: string,
  extras?: {
    timeout: number,
    app_instance_id?: string,
  },
}

class ApiService {
  /**
   *
   *
   * @static
   * @type {APIService}
   * @memberof ApiService
   */
  static instance: ApiService

  /**
   *
   *
   * @type {*}
   * @memberof ApiService
   */
  axiosClient: AxiosInstance

  /**
   *
   *
   * @static
   * @memberof ApiService
   */
  static rootStore

  private readonly unAuthApiCount: ObjectTypeNumber
  private readonly retryCounter: ObjectTypeNumber
  private tokenExpirationTime: number

  /**
   *
   */
  constructor() {
    this.axiosClient = axios.create({ ...API_CONFIG, baseURL: config.ACCOUNT_API })
    this.tokenExpirationTime = new Date().getTime()
    this.unAuthApiCount = {}
    this.retryCounter = {}
    this.configureInterceptors()
  }

  static init = (rootStore) => {
    ApiService.rootStore = rootStore
    ApiService.instance = new ApiService()
  }

  /**
   *
   *
   * @static
   * @memberof ApiService
   */
  static getInstance = (firebaseIdToken = null) => {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService()
    }
    if (firebaseIdToken) {
      API_CONFIG.headers.Authorization = `Bearer ${firebaseIdToken}`
      ApiService.instance.setTokenExpirationTime().then(() => {})
    }
    return ApiService.instance
  }

  /**
   *
   * To set token expiration time
   * @memberof ApiService
   */
  setTokenExpirationTime = async () => {
    const { issuedAtTime, expirationTime } = await getDecodedToken()
    const expiryTime = new Date(expirationTime || '').getTime() - new Date(issuedAtTime || '').getTime()
    this.tokenExpirationTime = new Date().getTime() + expiryTime
  }

  /**
   * Updates the auth token
   */
  updateAuthToken = (token: string) => {
    if (token) {
      this.setTokenExpirationTime().then(() => {})
    }
    API_CONFIG.headers.Authorization = `Bearer ${token}`
  }

  /**
   *
   * To handle request
   * @memberof ApiService
   */
  requestHandler = (request) => {
    return request
  }

  /**
   *
   * To handle error
   * @memberof ApiService
   */
  errorHandler = (error) => {
    return getGeneralApiProblem(error)
  }

  /**
   *
   * To handle success
   * @memberof ApiService
   */
  successHandler = (response) => {
    let { data, statusText } = response

    /**
     * data is coming as a string so used JSON.parse
     */
    if (typeof data === 'string' || data instanceof String) {
      data = JSON.parse(`${data}`)
    }

    if (statusText === 'OK') {
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (data?.status === 'success') {
      delete data.status
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (response?.status === 200) {
      delete this.retryCounter[response?.config?.url]
      response.kind = API_OK
      return { ...response, data }
    } else if (response?.status === 401) {
      delete this.retryCounter[response?.config?.url]
      return this.handleUnauthorizedError(response)
    } else {
      if (data.code === undefined) {
        data.code = response?.status
      }
      return this.errorHandler(data)
    }
  }

  /**
   *
   * Setup interceptor
   * @memberof ApiService
   */
  configureInterceptors = () => {
    this.axiosClient.interceptors.request.use(async (request) => {
      if (request.headers.Authorization && this.tokenExpirationTime - new Date().getTime() < REFRESH_TOKEN_TIME) {
        try {
          Sentry.addBreadcrumb('Fetching current user token for authorization header')
          const idToken = await getFirebaseInstance().auth().currentUser?.getIdToken(true)
          if (idToken) {
            Sentry.addBreadcrumb('Got current user token for authorization header')
            request.headers.Authorization = 'Bearer ' + idToken
            this.updateAuthToken(idToken)
          }
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            Sentry.log(`Axios API interceptor: ${request.url}: user logged out due to token expiry`)
            ApiService.rootStore.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'authApi.authTokenExpired' })
            ApiService.rootStore.AuthStore.logout()
          } else {
            Sentry.log(`Axios API interceptor: ${request.url}: unknown error: ${error}`)
          }
        }
      }
      return this.requestHandler(request)
    })
    this.axiosClient.interceptors.response.use(
      (response) => this.successHandler(response),
      (error) => this.errorHandler(error),
    )
  }

  /**
   * Handle unauthorized error
   * fetch new token from firebase
   * re-run the api call
   * */
  handleUnauthorizedError = (response: any) => {
    if (!getFirebaseInstance()?.auth()?.currentUser) {
      Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: current user not found`)
      return Promise.reject(response.error)
    }

    Sentry.addBreadcrumb(`Handle unauthorized error: ${response.request.responseURL}: refreshing token for ${this.unAuthApiCount[response.request.responseURL] || 1} times`)

    // Checking the count of unauthorised api call to prevent infinite call to the function
    if (this.unAuthApiCount[response.request.responseURL]) {
      if (this.unAuthApiCount[response.request.responseURL] >= MAX_RETRY) {
        Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: max refresh reached ${this.unAuthApiCount[response.request.responseURL]} times`)
        delete this.unAuthApiCount[response.request.responseURL]
        return Promise.reject(response.error)
      } else {
        this.unAuthApiCount[response.request.responseURL] += 1
      }
    } else {
      this.unAuthApiCount[response.request.responseURL] = 1
    }

    return new Promise((resolve, reject) => {
      (async () => {
        try {

          // original request, with old auth header
          const originalRequest = response.config

          // Fetch new idToken from firebase, using force refresh = true
          const idToken = await getFirebaseInstance().auth().currentUser.getIdToken(true)

          // Update auth token so upcoming requests will have a valid idToken
          this.updateAuthToken(idToken)

          // Updating original request to use new valid idToken as authorization header
          originalRequest.headers.Authorization = 'Bearer ' + idToken

          const finalResponse = await this.axiosClient.request(originalRequest)
          delete this.unAuthApiCount[response.request.responseURL]
          resolve(finalResponse)
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: user logged out due to token expiry`)
            ApiService.rootStore.ToasterStore.showSnackbar({ status: SNACKBAR_STATUS.ERROR, error: 'authApi.authTokenExpired' })
            ApiService.rootStore.AuthStore.logout()
          } else {
            Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: unknown error: ${error}`)
            reject(error)
          }
        }
      })()
    })
  }

  onException = (error, timeout, requestType, apiPath, options, payload?) => {
    timeout && clearTimeout(timeout)

    if (RETRY_APIS.includes(apiPath) && (!this.retryCounter[apiPath] || (this.retryCounter[apiPath] < MAX_RETRY))) {
      this.retryCounter[apiPath] = (this.retryCounter[apiPath] || 0) + 1

      if (requestType === 'GET') {
        return this.get(apiPath, options)
      } else if (requestType === 'POST') {
        return this.post(apiPath, payload, options)
      } else if (requestType === 'PUT') {
        return this.put(apiPath, payload, options)
      } else if (requestType === 'DELETE') {
        return this.delete(apiPath, payload, options)
      } else {
        delete this.retryCounter[apiPath]
        throw error
      }

    } else if (error?.name === 'TypeError') {
      delete this.retryCounter[apiPath]
      throw new APIError('Network Error', ERROR_CODES.CUSTOM_API_TYPE_ERROR)
    } else {
      delete this.retryCounter[apiPath]
      throw error
    }
  }

  /**
   *
   * GET request method
   * @memberof ApiService
   */
  get = async (apiPath: string, options?: Options) : Promise<any> => {

    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)

    return await this.axiosClient
      .get(apiPath, {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),
        responseType: API_RESPONSE_TYPE,
        // validateStatus returns the response in case of error
        validateStatus: () => true,
        ...options?.extras

      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((error) => this.onException(error, timeout, 'GET', apiPath, options))
  }

  /**
   *
   * DELETE request method
   * @memberof ApiService
   */
  delete = async (apiPath: string, payload: Record<string, any>, options?: Options) : Promise<any> => {

    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)

    return await this.axiosClient.delete(
      apiPath,
      {
        data: payload,
        headers: API_CONFIG.headers,
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),
        // validateStatus returns the response in case of error
        validateStatus: () => true,
      },
    ).then((response) => {
      return response
    }).catch((error) => this.onException(error, timeout, 'DELETE', apiPath, options, payload))
  }

  /**
   *
   * POST request method
   * @memberof ApiService
   */
  post = async (apiPath: string, payload: Record<string, any>, options?: Options) : Promise<any> => {
    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
    const appInstanceId = await getAppInstanceId()
    const payloadWithAppId = { ...payload, app_instance_id: appInstanceId, app_type: Device.appType }
    return await this.axiosClient
      .post(apiPath, JSON.stringify(payloadWithAppId), {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),

        // validateStatus returns the response in case of error
        validateStatus: () => true,
      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((error) => this.onException(error, timeout, 'POST', apiPath, options, payload))
  }

  /**
   *
   * PUT request method
   * @memberof ApiService
   */
  put = async (apiPath: string, payload: Record<string, any>, options?: Options) : Promise<any> => {
    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)

    return await this.axiosClient
      .put(apiPath, JSON.stringify(payload), {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        headers: API_CONFIG.headers,
        transformRequest: (data, headers) => options?.transformRequest ? options.transformRequest(data, headers) : data,
        transformResponse: (res) => responseTransformer(res, options?.transformResponse),
        // validateStatus returns the response in case of error
        validateStatus: () => true,
      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((error) => this.onException(error, timeout, 'PUT', apiPath, options, payload))
  }

  /**
   *
   * PATCH request method
   * @memberof ApiService
   */
  patch = async (apiPath: string, payload: Record<string, any>) => {
    return await this.axiosClient.patch(apiPath, payload).then((response) => response)
  }
}

export default ApiService
