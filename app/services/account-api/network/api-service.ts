import axios from 'axios'
import { getGeneralApiProblem } from './api-problem'

import * as ApiConstants from './api-constants'
import { getDecodedToken, getFirebaseInstance } from '../../firebase-oauth/react-hooks/firebase-config'
import { config } from '@config'
import { translate } from '@translate'
import { SnackbarDuration, SnackbarStatus } from '../../../components/toaster/constants'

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
const REFRESH_TOKEN_TIME = 60 * 1000

interface Options {
  transformRequest?: Function,
  transformResponse?: Function,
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

  private readonly unauthApiCount: {}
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
    this.tokenExpirationTime = +new Date()
    this.unauthApiCount = {}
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
    const exipryTime = +new Date(expirationTime || '') - +new Date(issuedAtTime || '')
    const localExipry = +new Date() + exipryTime
    this.tokenExpirationTime = localExipry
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
    }
    if (data && data.status === 'success') {
      delete data.status
      response.kind = ApiConstants.API_OK
      return { ...response, data }
    } else if (response.status === 200) {
      response.kind = ApiConstants.API_OK
      return response
    } else if (response.status === 401) {
      return this.handleUnauthorizedError(response)
    } else {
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
      if (this.tokenExpirationTime - +new Date() < REFRESH_TOKEN_TIME) {
        try {
          const idToken = await getFirebaseInstance().auth().currentUser.getIdToken(true)
          request.headers.common.Authorization = 'Bearer ' + idToken
          this.updateAuthToken(idToken)
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            ApiService.rootStore.ToasterStore.addSnackbar(translate('authApi.authTokenExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
            ApiService.rootStore.AuthDetails.logout()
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
    if (!getFirebaseInstance()?.auth()?.currentUser) return Promise.reject(response.error)

    // Checking the count of unauthorised api call to prevent infinite call to the function
    if (this.unauthApiCount[response.request.responseURL]) {
      if (this.unauthApiCount[response.request.responseURL] >= MAX_RETRY) {
        delete this.unauthApiCount[response.request.responseURL]
        return Promise.reject(response.error)
      } else {
        this.unauthApiCount[response.request.responseURL] += 1
      }
    } else {
      this.unauthApiCount[response.request.responseURL] = 1
    }

    return new Promise((resolve, reject) => {
      (async () => {
        try {

          // original requst, with old auth header
          const originalRequest = response.config

          // Fetch new idToken from firebase, using forcre refresh = true
          const idToken = await getFirebaseInstance().auth().currentUser.getIdToken(true)

          // Update auth token so upcoming requests will have a valid idToken
          this.updateAuthToken(idToken)

          // Updating original request to use new valid idToken as authorization header
          originalRequest.headers.Authorization = 'Bearer ' + idToken

          const resonse = await this.axiosClient.request(originalRequest)
          resolve(resonse)
        } catch (error) {
          if (error?.code === 'auth/user-token-expired') {
            // Token expired/invalidated from backend, showing custom message
            ApiService.rootStore.ToasterStore.addSnackbar(translate('authApi.authTokenExpired'), SnackbarStatus.ERROR, true, SnackbarDuration.MEDIUM)
            ApiService.rootStore.AuthDetails.logout()
          } else {
            reject(error)
          }
        }
      })()
    })
  }

  /**
   *
   * GET request method
   * @memberof ApiService
   */
  get = async (apiPath: string, options?: Options) => {

    return await this.axiosClient
      .get(apiPath, {
        baseURL: options?.baseURL,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => {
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
      })
      .then((response) => {
        return response
      })
  }

  /**
   *
   * DELETE request method
   * @memberof ApiService
   */
  delete = async (apiPath: string) => {
    return await this.axiosClient.delete(apiPath).then((response) => response)
  }

  /**
   *
   * POST request method
   * @memberof ApiService
   */
  post = async (apiPath: string, payload: Record<string, any>, options?: Options) => {
    return await this.axiosClient
      .post(apiPath, JSON.stringify(payload), {
        baseURL: options?.baseURL,
        headers: this.axiosClient.defaults.headers.common,
        transformRequest: [
          (data, headers) => {
            return options?.transformRequest ? options.transformRequest(data, headers) : data
          },
        ],
        transformResponse: (res) => (responseTransformer(res, options?.transformResponse)),
        /*
            validateStatus returns the response in case of error
        */
        validateStatus: () => {
          return true
        },
      })
      .then((response) => response)
  }

  /**
   *
   * PUT request method
   * @memberof ApiService
   */
  put = async (apiPath: string, payload: Record<string, any>, options?: Options) => {
    return await this.axiosClient
      .put(apiPath, JSON.stringify(payload), {
        baseURL: options?.baseURL,
        headers: this.axiosClient.defaults.headers.common,
        transformResponse: (res) => (responseTransformer(res, options?.transformResponse)),
        /*
         validateStatus returns the response in case of error
        */
        validateStatus: () => {
          return true
        },
      })
      .then((response) => response)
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
