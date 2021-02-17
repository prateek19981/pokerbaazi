import { Linking } from 'react-native'
import { Version, Options } from './types'

export class UpdaterIpa {

  public type: string
  private options: Options

  constructor(options: Options, version: Version) {
    this.type = 'app-store'
    this.options = options
  }

  async checkForUpdate () {
    return true
  }

  download = async (onProgress: (progress: number) => void) => {}

  install = async () => {
    await Linking.openURL(this.options.ipa)
  }
}
