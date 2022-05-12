import Tron from 'reactotron-react-native'
import { FileLogger, LogLevel } from 'react-native-file-logger'
import * as RNFS from 'react-native-fs'

import { Device } from '@baazi-games/rn-utils-device'
import { getFormattedCurrentDateTime } from '@baazi-games/js-common-utils'

/** Do Nothing. */
const noop = () => undefined

const EmptyTron = {
  benchmark: noop,
  clear: noop,
  close: noop,
  configure: noop,
  connect: noop,
  display: noop,
  error: noop,
  image: noop,
  log: noop,
  logImportant: noop,
  onCustomCommand: noop,
  overlay: noop,
  reportError: noop,
  send: noop,
  startTimer: noop,
  storybookSwitcher: noop,
  use: noop,
  useReactNative: noop,
  warn: noop,
  apiResponse: noop
}

const stringifyMessages = (messages: any[]) => {
  return messages.map(message => typeof message === 'object' ? JSON.stringify(message) : message).join(' - ')
}
const getColor = (level?) => {
  if (!Device.isDebug) return ''

  switch (level) {
    case LogLevel.Info: return '\x1b[35m'
    case LogLevel.Warning: return '\x1b[33m'
    case LogLevel.Error: return '\x1b[31m'
    case LogLevel.Debug: return '\x1b[37m'
    default: return '\x1b[0m'
  }
}

const formatter = (level, msg) => {
  return `${getColor(level)}[ ${getFormattedCurrentDateTime()} ] - [ ${LogLevel[level].toUpperCase()} ] - ${msg} ${getColor()}`
}

export const Logger = {

  logsEnabled: true,

  init: () => {
    FileLogger.configure(
      {
        logsDirectory: RNFS.ExternalDirectoryPath + '/zoom-logs/',
        maximumNumberOfFiles: 20,
        captureConsole: true,
        formatter: formatter
      }
    )
  },

  toggleLogs: () => {
    Logger.logsEnabled = !Logger.logsEnabled
  },

  log: (...messages: any[]) => {
    try {
      if (Logger.logsEnabled) {
        Device.isDebug
          ? console.log(formatter(LogLevel.Debug, stringifyMessages(messages)))
          : FileLogger.write(LogLevel.Debug, stringifyMessages(messages))
      }
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  info: (...messages: any[]) => {
    try {
      if (Logger.logsEnabled) {
        Device.isDebug
          ? console.log(formatter(LogLevel.Info, stringifyMessages(messages)))
          : FileLogger.write(LogLevel.Info, stringifyMessages(messages))
      }
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  error: (...messages: any[]) => {
    try {
      if (Logger.logsEnabled) {
        Device.isDebug
          ? console.log(formatter(LogLevel.Error, stringifyMessages(messages)))
          : FileLogger.write(LogLevel.Error, stringifyMessages(messages))
      }
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  warn: (...messages: any[]) => {
    try {
      if (Logger.logsEnabled) {
        Device.isDebug
          ? console.log(formatter(LogLevel.Warning, stringifyMessages(messages)))
          : FileLogger.write(LogLevel.Warning, stringifyMessages(messages))
      }
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  tron: Device.isDebug ? Tron : EmptyTron
}
