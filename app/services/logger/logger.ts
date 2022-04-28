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

export const Logger = {
  init: () => {
    FileLogger.configure(
      {
        logsDirectory: RNFS.ExternalDirectoryPath + '/zoom-logs/',
        maximumNumberOfFiles: 20,
        captureConsole: true
      }
    )
  },

  log: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Debug, JSON.stringify(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  info: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Info, JSON.stringify(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  error: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Error, JSON.stringify(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  warn: (...messages: any[]) => {
    try {
      Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Warning, JSON.stringify(messages))
    } catch (e) {
      FileLogger.write(LogLevel.Error, JSON.stringify(e))
    }
  },

  tron: Device.isDebug ? Tron : EmptyTron
}
