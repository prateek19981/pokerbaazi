import perf, { FirebasePerformanceTypes } from '@react-native-firebase/perf'
import { Device, PACK_VERSION } from '@utils'
import { ErrorHandler } from '@services'
import { StoreRef } from '@models'

const ATTRIBUTE_MAX_LENGTH = 99

export const TRACE_TYPE = {
  HOME_PAGE_LOAD_TIME: 'HOME_PAGE_LOAD_TIME',
  DEPOSIT_TIME: 'DEPOSIT_TIME',
  TABLE_JOINING: 'TABLE_JOINING',
  TABLE_INIT: 'TABLE_INIT',
  TABLE_CONNECT: 'TABLE_CONNECT'
}

type TraceType = typeof TRACE_TYPE[keyof typeof TRACE_TYPE]

interface RequestTraceInterface {
  traceMap: { [key: string]: FirebasePerformanceTypes.Trace | FirebasePerformanceTypes.HttpMetric }
  getTraceName: (traceType: TraceType, uniqueId?: string | number | null) => string
  createNetworkTrace: (
    requestUrlWithoutQuery: string,
    httpMethod: FirebasePerformanceTypes.HttpMethod
  ) => FirebasePerformanceTypes.HttpMetric | any
  addAttributesToTrace: (trace: FirebasePerformanceTypes.Trace | FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => void
  startCustomTrace: (traceType: TraceType, uniqueId?: string | number | null, attributes?: ObjectType) => any
  stopCustomTrace: (traceType: TraceType, uniqueId?: string | number | null) => void
  startNetworkTrace: (url: string, httpMethod: FirebasePerformanceTypes.HttpMethod | any) => any
  stopNetworkTrace: (trace: FirebasePerformanceTypes.HttpMetric, attributes: any) => void
  getRequestUrlFromRequestInterceptor: (baseUrl: string, endpoint: string) => string
}

const RequestTrace: RequestTraceInterface = {
  traceMap: {},

  getTraceName: (traceType: TraceType, uniqueId?: string | number | null) => uniqueId ? `${traceType}_${uniqueId}` : traceType,

  createNetworkTrace: (requestUrlWithoutQuery: string, httpMethod: FirebasePerformanceTypes.HttpMethod) => {
    if (!Device.isDebug) {
      const requestTrace = perf().newHttpMetric(requestUrlWithoutQuery, httpMethod)
      const userAttributes = {
        userId: StoreRef.store?.AuthStore?.userId ?? '',
        packVersion: PACK_VERSION ?? ''
      }
      RequestTrace.addAttributesToTrace(requestTrace, userAttributes)
      return requestTrace
    }
    return null
  },

  addAttributesToTrace: (trace: FirebasePerformanceTypes.Trace | FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => {
    for (const key in attributes) {
      let value = attributes[key]
      if (value) {
        if (typeof value !== 'string') {
          value = JSON.stringify(value)
        }
        if (value !== '') {
          value = value.length > ATTRIBUTE_MAX_LENGTH ? value.slice(0, ATTRIBUTE_MAX_LENGTH) : value
          trace.putAttribute(key, value)
        }
      }
    }
  },

  startCustomTrace: (traceType: TraceType, uniqueId?: string | number | null, attributes?: ObjectType) => {
    if (!Device.isDebug) {
      if (!traceType) {
        console.error('Trace cannot be started, traceType is NULL')
        return
      }
      const traceKey = RequestTrace.getTraceName(traceType, uniqueId)
      try {
        if (RequestTrace.traceMap[traceKey]) {
          ErrorHandler.log(`Trace ${traceKey} already exists`)
          return
        } else {
          const trace = perf().newTrace(traceKey)
          attributes && RequestTrace.addAttributesToTrace(trace, attributes)
          RequestTrace.traceMap[traceKey] = trace
          trace.start()
          return
        }
      } catch (e) {
        ErrorHandler.log(`ERROR in starting trace ${traceKey}: ${e}`)
      }
    }
  },

  stopCustomTrace: (traceType: TraceType, uniqueId?: string | number | null) => {
    if (!Device.isDebug) {
      if (!traceType) {
        console.error('Trace cannot be stopped, traceType is NULL')
        return
      }
      const traceKey = RequestTrace.getTraceName(traceType, uniqueId)
      try {
        if (RequestTrace.traceMap[traceKey]) {
          const trace = RequestTrace.traceMap[traceKey]
          delete RequestTrace.traceMap[traceKey]
          trace.stop()
          return
        } else {
          ErrorHandler.log(`Trace ${traceKey} doesn't exists`)
          return
        }
      } catch (e) {
        ErrorHandler.log(`ERROR in stopping trace ${traceKey}: ${e}`)
      }
    }
  },

  startNetworkTrace: (url: string, httpMethod: FirebasePerformanceTypes.HttpMethod | any) => {
    if (!Device.isDebug) {
      if (!url || !httpMethod) {
        return
      }
      try {
        const trace = RequestTrace.createNetworkTrace(url, httpMethod)
        trace.start()
        return trace
      } catch (e) {
        ErrorHandler.log(`ERROR in starting network trace ${url}: ${e}`)
        return null
      }
    }
  },

  stopNetworkTrace: (trace: FirebasePerformanceTypes.HttpMetric, attributes: any) => {
    if (!Device.isDebug) {
      if (!trace) {
        return
      }
      try {
        RequestTrace.addAttributesToTrace(trace, attributes)
        attributes?.status && trace.setHttpResponseCode(Number(attributes.status))
        trace.stop()
      } catch (e) {
        ErrorHandler.log(`Error in stopping custom network trace, ${e}`)
      }
    }
  },

  getRequestUrlFromRequestInterceptor: (baseUrl: string, endpoint: string) => {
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
}

export { RequestTrace }
