import { FileLogger, LogLevel } from 'react-native-file-logger'
import * as RNFS from 'react-native-fs'
import { Device } from '../../utils/device'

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

  addLog: (message, logLevel:LogLevel = LogLevel.Info) => {
    // Device.isDebug ? console.log(message) : FileLogger.write(logLevel, message)
  },

  log: (...messages: any[]) => {
    Device.isDebug ? console.log(...messages) : FileLogger.write(LogLevel.Info, JSON.stringify(messages))
  },

  error: (...messages: any[]) => {
    Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Error, JSON.stringify(messages))
  },

  warn: (...messages: any[]) => {
    Device.isDebug ? console.log(messages) : FileLogger.write(LogLevel.Warning, JSON.stringify(messages))
  },

}
