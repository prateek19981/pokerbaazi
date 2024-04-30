import { NativeModules } from 'react-native'
import perf, { FirebasePerformanceTypes } from '@react-native-firebase/perf'

const AppPerformance = NativeModules.AppPerformance

interface ResponseAttributes {
  status?: number
  errorCode?: number
  extraParams?: string
}

class RequestTrace {

  maxAttributeValueLength = 99
  tableOpeningTrace = {}
  depositTrace = {}

  addAttributesToTrace = (requestTrace: FirebasePerformanceTypes.Trace | FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => {
    for (const key in attributes) {
      let value = attributes[key]
      if (value) {
        if (typeof value !== 'string') {
          value = JSON.stringify(value)
        }
        if (value !== '') {
          value = value.length > this.maxAttributeValueLength ? value.slice(0, this.maxAttributeValueLength) : value
          requestTrace.putAttribute(key, value)
        }
      }
    }
  }

  startTableTrace = async (gameType: string, bigBlind: number) => {
    try {
      const requestTrace = perf().newTrace(`TABLE_JOINING_${gameType}_${bigBlind}`)
      await requestTrace.start()
      this.tableOpeningTrace[`TABLE_JOINING_${gameType}_${bigBlind}`] = requestTrace
      return true
    } catch (e) {
      // ErrorHandler.log(`Error in starting trace for api, ${e}`)
    }
    return null
  }

  stopTableTrace = async (gameType: string, bigBlind: number) => {
    try {
      if (this.tableOpeningTrace[`TABLE_JOINING_${gameType}_${bigBlind}`]) {
        await this.tableOpeningTrace[`TABLE_JOINING_${gameType}_${bigBlind}`].stop()
        delete this.tableOpeningTrace[`TABLE_JOINING_${gameType}_${bigBlind}`]
      }
    } catch (e) {
      // ErrorHandler.log(`Error in stopping trace, ${e}`)
    }
  }

  startTrace = async (requestUrlWithoutQuery: string, attributes?: ObjectType) => {
    try {
      const requestTrace = perf().newTrace(requestUrlWithoutQuery)
      await requestTrace.start()
      this.addAttributesToTrace(requestTrace, attributes)
      return requestTrace
    } catch (e) {
      // ErrorHandler.log(`Error in starting trace for api, ${e}`)
    }
    return null
  }

  startNetworkTrace = async (requestUrlWithoutQuery: string, httpMethod: FirebasePerformanceTypes.HttpMethod, attributes: ObjectType) => {
    try {
      const requestTrace = perf().newHttpMetric(requestUrlWithoutQuery, httpMethod)
      this.addAttributesToTrace(requestTrace, attributes)
      await requestTrace.start()
      return requestTrace
    } catch (e) {
      // ErrorHandler.log(`Error in starting network trace for api, ${e}`)
    }
    return null
  }

  endTrace = async (requestTrace: FirebasePerformanceTypes.Trace, attributes?: ResponseAttributes) => {
    try {
      attributes?.extraParams && this.addAttributesToTrace(requestTrace, JSON.parse(attributes.extraParams))
      await requestTrace.stop()
    } catch (e) {
      // ErrorHandler.log(`Error in stopping trace, ${e}`)
    }
  }

  endNetworkTrace = async (requestTrace: FirebasePerformanceTypes.HttpMetric, attributes: ObjectType) => {
    try {
      this.addAttributesToTrace(requestTrace, attributes)
      attributes?.status && requestTrace.setHttpResponseCode(Number(attributes.status))
      await requestTrace.stop()
    } catch (e) {
      // ErrorHandler.log(`Error in stopping trace, ${e}`)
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
    return requestUrlName?.split('?')[0]
  }

  logTrace = async (requestUrlWithoutQuery: string, connectionStatus?: string, attributes: { [k: string]: string } = {}) => {
    try {
      // following are URLs for socket connection
      // pokerbaazi-cash-1.pokerbaazi.com:443: connected
      // pokermainlobby.pokerbaazi.com:443: unknown socket error
      // wss://prodtour7.pokerbaazi.com:443/ws/7:1505287TD :connected
      // wss://prodmain.pokerbaazi.com/ws/mainLobby:
      // wss://prodmain.pokerbaazi.com/ws/mainLobby:Error
      // wss://prodmain.pokerbaazi.com/ws/mainLobby:TransportError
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
      this.addAttributesToTrace(requestTrace, attributes)
      await requestTrace.stop()
    } catch (e) {
      // ErrorHandler.log(`Error in starting trace for api ${requestUrlWithoutQuery}`)
    }
    return null
  }

  startDepositTrace = async (txnId: number) => {
    try {
      const requestTrace = perf().newTrace("DEPOSIT_TIME")
      await requestTrace.start()
      this.depositTrace[txnId] = requestTrace
      return true
    } catch (e) {
      // ErrorHandler.log(`Error in starting trace for api, ${e}`)
    }
    return null
  }

  stopDepositTrace = async (
    txnId: number
  ) => {
    try {
      if (this.depositTrace[txnId]) {
        await this.depositTrace[txnId].stop()
        delete this.depositTrace[txnId]
      }
    } catch (e) {
      // ErrorHandler.log(`Error in stopping trace, ${e}`)
    }
  }
}

const TraceUtils = {
  stopAppInitTrace: () => {
    AppPerformance.stopAppInitTrace()
  },

  stopSplashTrace: () => {
    AppPerformance.stopSplashTrace()
  },

}

export { RequestTrace, TraceUtils }
