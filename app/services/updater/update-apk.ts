import * as RNFS from "react-native-fs"
import { NativeModules, Platform } from "react-native"
import satisfies from 'semver/functions/satisfies'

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

export async function checkUpdate (
  url: string
): Promise<null|UpdateAPKVersion> {
  if (Platform.OS !== "android") {
    return null
  }

  if (!url) {
    // console.log("RNUpdateAPK::checkUpdate - url doesn't exist.")
    return null
  }

  const response = await fetch(url)
  const remote: UpdateAPKVersion = await response.json()

  if (
    !remote ||
    RNUpdateAPK.versionName === remote.version ||
    !satisfies(RNUpdateAPK.versionName, remote.version)
  ) {
    return null
  }
  
  return remote
}

export async function download (
  remote: UpdateAPKVersion,
  progressCallback?: (percentage: number, total: number, written: number) => void
): Promise<string> {
  if (Platform.OS !== "android") {
    return null
  }
  const progress = data => {
    const percentage = (data.bytesWritten / data.contentLength) || 0
    if (progressCallback) {
      progressCallback(percentage, data.contentLength, data.bytesWritten)
    }
  }
  const begin = () => {
    // console.log("RNUpdateAPK::downloadApk - downloadApkStart")
  }

  const downloadDestPath = `${RNFS.CachesDirectoryPath}/NewApp.apk`

  try {
    await RNFS.downloadFile({
      fromUrl: remote.bundle,
      toFile: downloadDestPath,
      begin,
      progress,
      background: true,
      progressDivider: 1,
    }).promise

    const hash = await RNFS.hash(downloadDestPath, 'md5')

    if (remote.hash && remote.hash !== hash) {
      console.log(
        "The signature hash seem unequal. Download will fail"
      )
    }
    return downloadDestPath
  } catch (err) {
    console.log('[update-apk]', err)
  }
  return null
}

export async function install (
  downloadDestPath: string,
  fileProviderAuthority: string
): Promise<any> {
  if (Platform.OS !== "android") {
    return null
  }

  const res = await RNUpdateAPK.getApkInfo(downloadDestPath)
  if (res.signatures[0].thumbprint !== RNUpdateAPK.signatures[0].thumbprint) {
    console.log(
      "The signature thumbprints seem unequal. Install will fail"
    )
    return null
  }

  return RNUpdateAPK.installApk(
    downloadDestPath,
    fileProviderAuthority
  )
}

export function patchSSLProvider(force = false, dialogIfRepairable = false) {
  if (Platform.OS !== "android") {
    return Promise.resolve(true)
  }
  return RNUpdateAPK.patchSSLProvider(force, dialogIfRepairable)
}
