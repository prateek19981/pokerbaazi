import { NativeModules } from 'react-native'
import * as RNFS from 'react-native-fs'
import { UpdateInfo, Options, Version } from './types'

const RNUpdateAPK = NativeModules.RNUpdateAPK

export interface UpdateAPKVersion {
  version: string
  timestamp: string|number
  bundle: string
  size: string|number
  hash: string
  promo: string[]
  force: boolean
  provider: string
}

export class UpdaterApk {
  public type: string
  public info: Version
  private options: Options
  private localPackage: {
    path: string | undefined
  }

  constructor(options: Options, info: Version) {
    this.type = 'server-apk'
    this.info = info
    this.options = options
    this.localPackage = {
      path: undefined
    }

  }

  async checkForUpdate () {
    return true
  }

  download = async (onProgress: (progress: {progress: number, receivedBytes: number, totalBytes: number}) => void) => {
    const fromUrl = this.options.apk.replace(/{\s*(\w+?)\s*}/g, (_, token) => this.info[token] || '')
    const toFile = `${RNFS.CachesDirectoryPath}/NewApp.apk`
    const progress = (p) => onProgress && onProgress({
      progress: p.bytesWritten / p.contentLength,
      receivedBytes: p.bytesWritten,
      totalBytes: p.contentLength
    })

    RNUpdateAPK.patchSSLProvider(false, false).catch(() => console.error('Possible SSL Problem'))

    const remotePackage = await RNFS.downloadFile({
      fromUrl,
      toFile,
      progress,
      background: true,
      progressDivider: 1,
    }).promise
    onProgress && onProgress({
      progress: 1,
      receivedBytes: remotePackage.bytesWritten,
      totalBytes: remotePackage.bytesWritten,
    })
    this.localPackage.path = toFile

    return toFile
  }

  install = async () => {
    const res = await RNUpdateAPK.getApkInfo(this.localPackage.path)
    if (res.signatures[0].thumbprint !== RNUpdateAPK.signatures[0].thumbprint) {
      console.error(
        'The signature thumbprints seem unequal. Install will fail',
      )
      return null
    }

    return RNUpdateAPK.installApk(
      this.localPackage.path,
      this.options.provider
    )
  }
}
