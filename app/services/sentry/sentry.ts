import * as SentryService from '@sentry/react-native'
import { CaptureContext, Event, Severity } from '@sentry/types'
import { config } from '@config'
import { Device } from '../../utils/device'
import { Logger } from '../logger'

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
      Logger.addLog(message)
    } else {
      SentryService.captureMessage(message, captureContext)
    }
  },

  error: (exception: any, captureContext?: CaptureContext) => {
    if (Device.isDebug) {
      console.log(exception, captureContext)
    } else {
      SentryService.captureException(exception, captureContext)
    }
  },

  event: (event: Event) => {
    return !Device.isDebug ? SentryService.captureEvent(event) : ''
  },

  addBreadcrumb: (message: string | ObjectType) => {
    message = typeof message === 'string' ? message : JSON.stringify(message)

    if (Device.isDebug) {
      console.log(message)
    } else {
      SentryService.addBreadcrumb({ message: message })
    }
  }
}
