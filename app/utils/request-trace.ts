import { NativeModules } from 'react-native'
import perf, { FirebasePerformanceTypes } from '@react-native-firebase/perf'
import { Device } from '@utils'
import { ErrorHandler } from '@services'

const ATTRIBUTE_MAX_LENGTH = 99
const AppPerformance = NativeModules.AppPerformance

interface ResponseAttributes {
  status?: number
  errorCode?: number
  extraParams?: string
}

class RequestTrace {
  static tableOpeningTrace = {}
  static depositTrace = {}
  static tableConnectTrace = {}
  static tableInitTrace = {}

  static addAttributesToTrace = (requestTrace: FirebasePerformanceTypes.Trace | FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => {
    if (!Device.isDebug) {
      for (const key in attributes) {
        let value = attributes[key]
        if (value) {
          if (typeof value !== 'string') {
            value = JSON.stringify(value)
          }
          if (value !== '') {
            value = value.length > ATTRIBUTE_MAX_LENGTH ? value.slice(0, ATTRIBUTE_MAX_LENGTH) : value
            requestTrace.putAttribute(key, value)
          }
        }
      }
    }
  }

  static startTableTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newTrace(`TABLE_JOINING_${serverUrl}`)
        await requestTrace.start()
        RequestTrace.tableOpeningTrace[`TABLE_JOINING_${serverUrl}`] = requestTrace
        return true
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
    return null
  }

  static stopTableTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        if (RequestTrace.tableOpeningTrace[`TABLE_JOINING_${serverUrl}`]) {
          await RequestTrace.tableOpeningTrace[`TABLE_JOINING_${serverUrl}`].stop()
          delete RequestTrace.tableOpeningTrace[`TABLE_JOINING_${serverUrl}`]
        }
      } catch (e) {
        ErrorHandler.log(`Error in stopping trace, ${e}`)
      }
    }
  }

  static startTrace = async (requestUrlWithoutQuery: string, attributes: ObjectType) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newTrace(requestUrlWithoutQuery)
        await requestTrace.start()
        RequestTrace.addAttributesToTrace(requestTrace, attributes)
        return requestTrace
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
    return null
  }

  static startNetworkTrace = async (requestUrlWithoutQuery: string, httpMethod: FirebasePerformanceTypes.HttpMethod, attributes: ObjectType) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newHttpMetric(requestUrlWithoutQuery, httpMethod)
        RequestTrace.addAttributesToTrace(requestTrace, attributes)
        await requestTrace.start()
        return requestTrace
      } catch (e) {
        ErrorHandler.log(`Error in starting network trace for api, ${e}`)
      }
    }
    return null
  }

  static endTrace = async (requestTrace: FirebasePerformanceTypes.Trace, attributes: ResponseAttributes) => {
    if (!Device.isDebug) {
      try {
        attributes?.extraParams && RequestTrace.addAttributesToTrace(requestTrace, JSON.parse(attributes.extraParams))
        await requestTrace.stop()
      } catch (e) {
        ErrorHandler.log(`Error in stopping trace, ${e}`)
      }
    }
  }

  static endNetworkTrace = async (requestTrace: FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => {
    if (!Device.isDebug) {
      try {
        RequestTrace.addAttributesToTrace(requestTrace, attributes)
        attributes?.status && requestTrace.setHttpResponseCode(Number(attributes.status))
        await requestTrace.stop()
      } catch (e) {
        ErrorHandler.log(`Error in stopping trace, ${e}`)
      }
    }
  }

  static getRequestUrlFromRequestInterceptor = (baseUrl: string, endpoint: string) => {
    if (!Device.isDebug) {
      if (!endpoint || typeof endpoint !== 'string') {
        throw new Error('endpoint not string value')
      }
      if (!baseUrl || typeof baseUrl !== 'string') {
        throw new Error('baseUrl not string value')
      }
      const shouldAddBackSlash = baseUrl[baseUrl.length - 1] !== '/' && endpoint[0] !== '/'
      const requestUrlName = baseUrl + (shouldAddBackSlash ? '/' : '') + endpoint
      return requestUrlName?.split('?')[0]
    }
    return null
  }

  static logTrace = async (requestUrlWithoutQuery: string, connectionStatus?: string, attributes: { [k: string]: string } = {}) => {
    if (!Device.isDebug) {
      try {
        const socketPortNumber = '443'
        if (requestUrlWithoutQuery.includes(socketPortNumber)) {
          const requestParts = requestUrlWithoutQuery.split(socketPortNumber)
          if (requestParts.length > 0) {
            requestUrlWithoutQuery = requestParts[0]
          }
        }
        const socketUrlWithStatus = requestUrlWithoutQuery + connectionStatus
        const requestTrace = perf().newHttpMetric(socketUrlWithStatus, 'GET')
        await requestTrace.start()
        // appending a static status code as sockets don't give response code.// warning fix
        requestTrace.setHttpResponseCode(200)
        RequestTrace.addAttributesToTrace(requestTrace, attributes)
        await requestTrace.stop()
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api ${requestUrlWithoutQuery}`)
      }
    }
    return null
  }

  static startDepositTrace = async (txnId: number) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newTrace("DEPOSIT_TIME")
        await requestTrace.start()
        RequestTrace.depositTrace[txnId] = requestTrace
        return true
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
    return null
  }

  static stopDepositTrace = async (txnId: number) => {
    if (!Device.isDebug) {
      try {
        if (RequestTrace.depositTrace[txnId]) {
          await RequestTrace.depositTrace[txnId].stop()
          delete RequestTrace.depositTrace[txnId]
        }
      } catch (e) {
        ErrorHandler.log(`Error in stopping trace, ${e}`)
      }
    }
  }

  static stopTableConnectTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        if (RequestTrace.tableConnectTrace[`TABLE_CONNECT_${serverUrl}`]) {
          await RequestTrace.tableConnectTrace[`TABLE_CONNECT_${serverUrl}`].stop()
          delete RequestTrace.tableConnectTrace[`TABLE_CONNECT_${serverUrl}`]
        }
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
  }

  static startTableConnectTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newTrace(`TABLE_CONNECT_${serverUrl}`)
        await requestTrace.start()
        RequestTrace.tableConnectTrace[`TABLE_CONNECT_${serverUrl}`] = requestTrace
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
  }

  static stopTableInitTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        if (RequestTrace.tableInitTrace[`TABLE_INIT_${serverUrl}`]) {
          await RequestTrace.tableInitTrace[`TABLE_INIT_${serverUrl}`].stop()
          delete RequestTrace.tableInitTrace[`TABLE_INIT_${serverUrl}`]
        }
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
  }

  static startTableInitTrace = async (serverUrl: string) => {
    if (!Device.isDebug) {
      try {
        const requestTrace = perf().newTrace(`TABLE_INIT_${serverUrl}`)
        await requestTrace.start()
        RequestTrace.tableInitTrace[`TABLE_INIT_${serverUrl}`] = requestTrace
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
  }
}

const TraceUtils = {
  stopAppInitTrace: () => {
    !Device.isDebug && AppPerformance.stopAppInitTrace()
  },

  stopSplashTrace: () => {
    !Device.isDebug && AppPerformance.stopSplashTrace()
  },

  stopAppLoadTrace: () => {
    !Device.isDebug && AppPerformance.stopAppLoadTrace()
  },

  startAppInitTrace: () => {
    if (!Device.isDebug) {
      try {
        AppPerformance.startAppInitTrace()
      } catch (e) {
        ErrorHandler.log(`Error in starting trace for api, ${e}`)
      }
    }
  },
}

export { RequestTrace, TraceUtils }
