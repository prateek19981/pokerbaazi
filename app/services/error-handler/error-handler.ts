import crashlytics from '@react-native-firebase/crashlytics'

interface User {
  [key: string]: any;
  id?: string | number;
  ip_address?: string;
  email?: string;
  username?: string;
  segment?: string;
}

interface LoggerType {
  log: (...messages: any[]) => void
  info: (...messages: any[]) => void
  error: (...messages: any[]) => void
}

interface CustomOptions {
  logger?: LoggerType
  isDebug: boolean
  isRelease: boolean
}

export const ErrorHandler = {
  Logger: undefined,
  isDebug: false,
  isRelease: false,

  init: (customOptions : CustomOptions) => {
    ErrorHandler.Logger = customOptions.logger
    ErrorHandler.isDebug = customOptions.isDebug
    ErrorHandler.isRelease = customOptions.isRelease
  },

  setUser: (userInfo : User) => {
    crashlytics().setAttributes(userInfo)
  },

  log: (message : string, errorName?: string) => {
    message = typeof message === 'string' ? message : JSON.stringify(message)
    crashlytics().recordError(new Error(message), errorName)
    !ErrorHandler.isRelease && ErrorHandler.Logger?.error(message)
  },

  error: (error : Error, errorType?: string) => {
    crashlytics().recordError(error, errorType)
    !ErrorHandler.isRelease && ErrorHandler.Logger?.error(error.message)
  },

  addBreadcrumb: (message: string) => {
    message = typeof message === 'string' ? message : JSON.stringify(message)
    crashlytics().log(message)
    !ErrorHandler.isRelease && ErrorHandler.Logger?.error(message)
  }

}
