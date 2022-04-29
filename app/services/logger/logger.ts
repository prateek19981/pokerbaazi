import { FileLogger, LogLevel } from 'react-native-file-logger'
import * as RNFS from 'react-native-fs'
import { Device } from '../../utils/device'
import Tron from 'reactotron-react-native'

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

export const Logger = {
  init: () => {
    FileLogger.configure(
      {
        logsDirectory: RNFS.ExternalDirectoryPath + '/zoom-logs/',
        maximumNumberOfFiles: 20,
        captureConsole: true,
        formatter: (level, msg) => {
          const date = new Date()
          const timestamp = `${date.toLocaleDateString()} ${date.toLocaleTimeString()} ${date.getMilliseconds()}`
          return `[${timestamp}] - [${LogLevel[level]}] - ${msg}`

        }
      }
    )
  },

  log: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Debug, stringifyMessages(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  info: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Info, stringifyMessages(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  error: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Error, stringifyMessages(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  warn: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Warning, stringifyMessages(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  tron: Device.isDebug ? Tron : EmptyTron
}
