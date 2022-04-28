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
    Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Debug, JSON.stringify(messages))
  },

  info: (...messages: any[]) => {
    Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Info, JSON.stringify(messages))
  },

  error: (...messages: any[]) => {
    Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Error, JSON.stringify(messages))
  },

  warn: (...messages: any[]) => {
    Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Warning, JSON.stringify(messages))
  },

  tron: Device.isDebug ? Tron : EmptyTron
}
