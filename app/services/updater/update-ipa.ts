import { Linking } from 'react-native'
import { UpdateInfo, Version, Options } from './types'

export class UpdaterIpa {
  public info: UpdateInfo
  public type: string
  private options: Options

  constructor(options: Options, info: UpdateInfo) {
    this.type = 'app-store'
    this.options = options
    this.info = info
  }

  async checkForUpdate (remoteVersion: Version) {
    return true
  }

  download = async (onProgress: (progress: number) => void, installMode?) => {}

  install = async (installMode: any = "") => {
    await Linking.openURL(this.info.ipa_url)
  }
}
