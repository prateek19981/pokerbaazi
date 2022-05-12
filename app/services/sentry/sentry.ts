import * as SentryService from '@sentry/react-native'
import { CaptureContext, Event, Severity } from '@sentry/types'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'
import { Logger } from '@baazi-games/rn-services-logger'

interface UserInfo {
  id: string
  username: string
}

export const Sentry = {

  init: () => {
    !Device.isDebug && SentryService.init(config.SENTRY_CONFIG)
  },

  setUser: (userInfo: UserInfo) => {
    !Device.isDebug && SentryService.setUser(userInfo)
  },

  log: (message: string, captureContext?: CaptureContext | Severity) => {
    if (Device.isDebug) {
      Logger.error(message)
    } else {
      SentryService.captureMessage(message, captureContext)
      if (!Device.isRelease) {
        Logger.error(message)
      }
    }
  },

  error: (exception: any, captureContext?: CaptureContext) => {
    if (Device.isDebug) {
      Logger.error(exception, captureContext)
    } else {
      SentryService.captureException(exception, captureContext)
      if (!Device.isRelease) {
        Logger.error(exception)
      }
    }
  },

  event: (event: Event) => {
    return !Device.isDebug ? SentryService.captureEvent(event) : ''
  },

  addBreadcrumb: (message: string | ObjectType) => {
    message = typeof message === 'string' ? message : JSON.stringify(message)

    if (Device.isDebug) {
      Logger.log(message)
    } else {
      SentryService.addBreadcrumb({ message: message })
      if (!Device.isRelease) {
        Logger.info(message)
      }
    }
  }
}
