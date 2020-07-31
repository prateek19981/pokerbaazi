import { NativeModules } from 'react-native'
import * as RNFS from "react-native-fs"
import satisfies from 'semver/functions/satisfies'
import { isTrueString } from './utils'

import { UpdateInfo } from './types'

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
  public info: UpdateInfo
  private remotePackage: UpdateAPKVersion
  private localPackage: {
    path: string | undefined
  }

  constructor() {
    this.info = {
      force: true,
      type: 'server-apk',
      version: undefined,
      promo: [],
    }

    this.remotePackage = undefined
    this.localPackage = {
      path: undefined
    }
  }

  checkForUpdate = async (url): Promise<null|UpdateInfo> => {
    if (!url) {
      // console.log("RNUpdateAPK::checkUpdate - url doesn't exist.")
      return null
    }

    const response = await fetch(url)

    const remotePackage: UpdateAPKVersion = await response.json()

    RNUpdateAPK.patchSSLProvider(false, false).catch(() => console.log('Possible SSL Problem'))

    if (
      !remotePackage ||
       !satisfies(RNUpdateAPK.versionName, remotePackage.version)
    ) {
      return null
    }

    this.info = Object.assign(this.info, {
      force: isTrueString(remotePackage.force),
      promo: remotePackage.promo,
      version: remotePackage.version,
    })

    this.remotePackage = remotePackage

    return this.info
  }

  download = async (onProgress: (progress: number) => void) => {
    const progress = (p) => onProgress && onProgress(p.bytesWritten / p.contentLength)

    const downloadDestPath = `${RNFS.CachesDirectoryPath}/NewApp.apk`

    try {
      await RNFS.downloadFile({
        fromUrl: this.remotePackage.bundle,
        toFile: downloadDestPath,
        progress,
        background: true,
        progressDivider: 1,
      }).promise

      const hash = await RNFS.hash(downloadDestPath, 'md5')

      if (this.remotePackage.hash && this.remotePackage.hash !== hash) {
        console.log(
          "The signature hash seem unequal. Download will fail"
        )
      }
      this.localPackage.path = downloadDestPath
      return downloadDestPath
    } catch (err) {
      console.log('[update-apk]', err)
    }
    return null
  }

  install = async () => {
    const res = await RNUpdateAPK.getApkInfo(this.localPackage.path)
    if (res.signatures[0].thumbprint !== RNUpdateAPK.signatures[0].thumbprint) {
      console.log(
        "The signature thumbprints seem unequal. Install will fail"
      )
      return null
    }

    return RNUpdateAPK.installApk(
      this.localPackage.path,
      this.remotePackage.provider
    )
  }
}
