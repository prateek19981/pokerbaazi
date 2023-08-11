import perf, { FirebasePerformanceTypes } from '@react-native-firebase/perf'
import { Sentry } from '@services'
class RequestTrace {
  _maxAttributeValueLength = 99
  _addAttributesToTrace = (requestTrace: FirebasePerformanceTypes.Trace, attributes: { [k: string]: string }) => {
    for (const key in attributes) {
      let value = attributes[key]
      if (value) {
        if (typeof value !== 'string') {
          value = JSON.stringify(value)
        }
        if (value !== '') {
          value = value.length > this._maxAttributeValueLength ? value.slice(0, this._maxAttributeValueLength) : value
          requestTrace.putAttribute(key, value)
        }
      }
    }
  }

  startTrace = async (requestUrlWithoutQuery: string, attributes: { [k: string]: string } = {}) => {
    try {
      const requestTrace = perf().newTrace(requestUrlWithoutQuery)
      await requestTrace.start()
      this._addAttributesToTrace(requestTrace, attributes)
      return requestTrace
    } catch (e) {
      Sentry.log(`Error in starting trace for api ${requestUrlWithoutQuery}`)
    }
    return null
  }

  endTrace = async (requestTrace: FirebasePerformanceTypes.Trace, attributes: { [k: string]: string } = {}) => {
    try {
      this._addAttributesToTrace(requestTrace, attributes)
      await requestTrace.stop()
    } catch (e) {
      Sentry.log(`Error in stopping trace`)
    }
  }

  getRequestUrlFromRequestInterceptor = (baseUrl: string, endpoint: string) => {
    if (!endpoint || typeof endpoint !== 'string') {
      throw new Error('endpoint not string value')
    }
    if (!baseUrl || typeof baseUrl !== 'string') {
      throw new Error('baseUrl not string value')
    }
    const shouldAddBackSlash = baseUrl[baseUrl.length - 1] !== '/' && endpoint[0] !== '/'
    const requestUrlName = baseUrl + (shouldAddBackSlash ? '/' : '') + endpoint
    const requestUrlWithoutQuery = requestUrlName?.split('?')[0]
    return requestUrlWithoutQuery
  }

  logTrace = async (requestUrlWithoutQuery: string, attributes: { [k: string]: string } = {}) => {
    try {
      const requestTrace = perf().newTrace(requestUrlWithoutQuery)
      await requestTrace.start()
      this._addAttributesToTrace(requestTrace, attributes)
      await requestTrace.stop()
    } catch (e) {
      Sentry.log(`Error in starting trace for api ${requestUrlWithoutQuery}`)
    }
    return null
  }
}

export { RequestTrace }
