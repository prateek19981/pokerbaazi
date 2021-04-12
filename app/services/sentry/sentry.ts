import * as SentryService from '@sentry/react-native'
import { CaptureContext, Event, Severity } from '@sentry/types'
import { config } from '@config'
import { Device } from '../../utils/device'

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
    return !Device.isDebug ? SentryService.captureMessage(message, captureContext) : ''
  },

  error: (exception: any, captureContext?: CaptureContext) => {
    return !Device.isDebug ? SentryService.captureException(exception, captureContext) : ''
  },

  event: (event: Event) => {
    return !Device.isDebug ? SentryService.captureEvent(event) : ''
  }
}
