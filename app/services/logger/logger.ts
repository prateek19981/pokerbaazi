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

  addLog: (msg, logLevel:LogLevel = LogLevel.Info) => {
    Device.isDebug ? console.log(msg) : FileLogger.write(logLevel, msg)
  }
}
