import crashlytics from '@react-native-firebase/crashlytics'
import { convertValuesToString, Device, getCommonParams, Logger } from '@utils'
import { LogLevel } from 'react-native-file-logger'

interface User {
  [key: string]: string
  id: string
}

export enum ErrorSeverity {
  LOW,
  MODERATE,
  HIGH,
}

export interface ErrorHandlerType {
  setUser: (user: User) => void
  error: (err: Error, errorType?: string) => void
  addBreadcrumb: (message: string, severity?: ErrorSeverity) => void
  isEnable: boolean
}

export const ErrorHandler: ErrorHandlerType = {
  isEnable: !Device.isDebug,
  setUser: async (userInfo: User) => {
    if (ErrorHandler.isEnable){
      crashlytics().setUserId(String(userInfo.id))
      crashlytics().setAttributes(convertValuesToString(userInfo))
      const deviceParams = await getCommonParams()
      deviceParams.ip_address = await Device.getIP()
      crashlytics().setAttributes(convertValuesToString(deviceParams))
    }
  },

  error: (error: Error, errorType?: string) => {
    ErrorHandler.isEnable && crashlytics().recordError(error, errorType)
  },

  addBreadcrumb: (message: string | object, severity = ErrorSeverity.HIGH) => {
    if ( severity === ErrorSeverity.HIGH) {
      message = typeof message === 'string' ? message : JSON.stringify(message)
      if (ErrorHandler.isEnable) {
        crashlytics().log(`${severity ? `Severity: ${severity}, ` : ''} ${message}`)
      } else {
        Logger.printLogs(LogLevel.Info, [message])
      }
    }
  }

}
