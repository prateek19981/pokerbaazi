import crashlytics from '@react-native-firebase/crashlytics'
import { Device, Logger } from '@utils'
import { LogLevel } from 'react-native-file-logger'

interface User {
  [key: string]: any
  id?: string | number
  ip_address?: string
  email?: string
  username?: string
  segment?: string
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
  isEnable: Device.isRelease || (Device.isStaging && Device.isProd),

  setUser: (userInfo: User) => {
    ErrorHandler.isEnable && crashlytics().setAttributes(userInfo)
  },

  error: (error: Error, errorType?: string) => {
    ErrorHandler.isEnable && crashlytics().recordError(error, errorType)
  },

  addBreadcrumb: (message: string, severity = ErrorSeverity.HIGH) => {
    if ( severity === ErrorSeverity.HIGH) {
      if (ErrorHandler.isEnable) {
        message = typeof message === 'string' ? message : JSON.stringify(message)
        crashlytics().log(`${severity ? `Severity: ${severity}, ` : ''} ${message}`)
      } else {
        Logger.printLogs(LogLevel.Info, [message])
      }
    }
  }

}
