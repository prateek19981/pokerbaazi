import axios from 'axios'

import { config } from '@config'
import { SNACKBAR_STATUS, SnackbarStatus } from '@constants'

import { Sentry } from '../../sentry'
import { getDecodedToken, getFirebaseInstance } from '../../firebase-oauth/react-hooks/firebase-config'

import { getGeneralApiProblem } from './api-problem'
import * as ApiConstants from './api-constants'
import { API_TIMEOUT } from './api-constants'
import { TOKEN_ERROR_CODES } from './api-error-code'

const responseTransformer = (res, transformResponse) => {
  if (typeof res === 'string' || res instanceof String) {
    try {
      res = JSON.parse(`${res}`)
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

  let transformedResponse = (transformResponse && res.status === 'success') ? transformResponse(res) : res
  if (typeof transformedResponse === 'string' || transformedResponse instanceof String) {
    transformedResponse = JSON.parse(`${transformedResponse}`)
  }
  return res.status === 'success' ? { ...transformedResponse, status: res.status } : transformedResponse
}

const MAX_RETRY = 2
// This time is in ms and decides how many ms before expiration token should be refreshed
// Keeping 59 minutes instead of 60 to handle few edge cases where token might expire just before reaching the server
const REFRESH_TOKEN_TIME = 59 * 1000

interface Options {
  transformRequest?: FunctionTypeObject,
  transformResponse?: FunctionTypeObject,
  baseURL?: string,
  extras?: any,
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
  axiosClient

  /**
   *
   *
   * @static
   * @memberof ApiService
   */
  static rootStore

  private readonly unAuthApiCount: ObjectTypeNumber
  private tokenExpirationTime: number

  /**
   *
   */
  constructor(authToken = '') {
    if (authToken) {
      ApiConstants.API_CONFIG.headers.common['Authorization'] = authToken
      this.setTokenExpirationTime().then(() => {})
    }
    this.axiosClient = axios.create({ ...ApiConstants.API_CONFIG, baseURL: config.ACCOUNT_API })
    this.tokenExpirationTime = new Date().getTime()
    this.unAuthApiCount = {}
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
    if (firebaseIdToken) {
      const authToken = `Bearer ${firebaseIdToken}`
      ApiService.instance = new ApiService(authToken)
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
    this.axiosClient.defaults.headers.common.Authorization = `Bearer ${token}`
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
      response.kind = ApiConstants.API_OK
      return { ...response, data }
    } else if (data && data.status === 'success') {
      delete data.status
      response.kind = ApiConstants.API_OK
      return { ...response, data }
    } else if (response.status === 200) {
      response.kind = ApiConstants.API_OK
      return response
    } else if (response.status === 401) {
      return this.handleUnauthorizedError(response)
    } else {
      if (data.code === undefined) {
        data.code = response.status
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
      if (request.headers.common.Authorization && this.tokenExpirationTime - new Date().getTime() < REFRESH_TOKEN_TIME) {
        try {
          Sentry.addBreadcrumb('Fetching current user token for authorization header')
          const idToken = await getFirebaseInstance().auth().currentUser?.getIdToken(true)
          if (idToken) {
            Sentry.addBreadcrumb('Got current user token for authorization header')
            request.headers.common.Authorization = 'Bearer ' + idToken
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

    Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: refreshing token for ${this.unAuthApiCount[response.request.responseURL] || 1} times`)

    // Checking the count of unauthorised api call to prevent infinite call to the function
    if (this.unAuthApiCount[response.request.responseURL]) {
      if (this.unAuthApiCount[response.request.responseURL] >= MAX_RETRY) {
        delete this.unAuthApiCount[response.request.responseURL]
        Sentry.log(`Handle unauthorized error: ${response.request.responseURL}: max refresh reached ${this.unAuthApiCount[response.request.responseURL]} times`)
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

  isUnauthorizedResponse = (res) => {
    return res?.error && res.error[0]?.code && TOKEN_ERROR_CODES.includes(res.error[0].code)
  };

  /**
   *
   * GET request method
   * @memberof ApiService
   */
  get = async (apiPath: string, options?: Options) => {

    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)

    return await this.axiosClient
      .get(apiPath, {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => {
          if (this.isUnauthorizedResponse(res)) {
            return res
          }
          // Do your own parsing here if needed ie JSON.parse(res);
          if (options?.transformResponse) {
            const transformedResponse = options.transformResponse(res)
            return { ...transformedResponse, status: res.status }
          } else {
            return res
          }
        },
        responseType: ApiConstants.API_RESPONSE_TYPE,
        /*
            validateStatus returns the response in case of error
        */
        validateStatus: () => {
          return true
        },
        ...options?.extras

      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((actualError) => {
        clearTimeout(timeout)
        if (actualError.name === 'TypeError') {

          const customError = new Error('Network Error')
          customError.name = 'APIError'
          throw customError

        } else {
          throw actualError
        }
      })
  }

  /**
   *
   * DELETE request method
   * @memberof ApiService
   */
  delete = async (apiPath: string, payload: Record<string, any>) => {

    return await this.axiosClient.delete(apiPath, { data: payload }).then((response) => {
      return response
    }).catch((actualError) => {
      if (actualError.name === 'TypeError') {

        const customError = new Error('Network Error')
        customError.name = 'APIError'
        throw customError

      } else {
        throw actualError
      }
    })
  }

  /**
   *
   * POST request method
   * @memberof ApiService
   */
  post = async (apiPath: string, payload: Record<string, any>, options?: Options) => {
    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)
    return await this.axiosClient
      .post(apiPath, JSON.stringify(payload), {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        headers: this.axiosClient.defaults.headers.common,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => {
          if (this.isUnauthorizedResponse(res)) {
            return res
          }
          return responseTransformer(res, options?.transformResponse)
        },
        /*
            validateStatus returns the response in case of error
        */
        validateStatus: () => {
          return true
        },
      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((actualError) => {
        clearTimeout(timeout)
        if (actualError.name === 'TypeError') {

          const customError = new Error('Network Error')
          customError.name = 'APIError'
          throw customError

        } else {
          throw actualError
        }
      })
  }

  /**
   *
   * PUT request method
   * @memberof ApiService
   */
  put = async (apiPath: string, payload: Record<string, any>, options?: Options) => {
    const source = axios.CancelToken.source()
    const timeout = setTimeout(source.cancel, options?.extras?.timeout || API_TIMEOUT)

    return await this.axiosClient
      .put(apiPath, JSON.stringify(payload), {
        baseURL: options?.baseURL,
        cancelToken: source.token,
        headers: this.axiosClient.defaults.headers.common,
        transformResponse: (res) => {
          if (this.isUnauthorizedResponse(res)) {
            return res
          }
          return responseTransformer(res, options?.transformResponse)
        },
        /*
         validateStatus returns the response in case of error
        */
        validateStatus: () => {
          return true
        },
      }).then((response) => {
        clearTimeout(timeout)
        return response
      }).catch((actualError) => {
        clearTimeout(timeout)
        if (actualError.name === 'TypeError') {

          const customError = new Error('Network Error')
          customError.name = 'APIError'
          throw customError

        } else {
          throw actualError
        }
      })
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
