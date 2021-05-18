import axios from 'axios'
import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'
import { Device, Storage } from '@utils'
import { UpdaterInfo, Options } from './types'
import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'
import { UpdaterCodePush } from './update-code-push'
import { Sentry } from '../sentry'

const instance = axios.create({ timeout: 5000 })

export class Updater {
  public info: UpdaterInfo | null
  private readonly options: Options
  public driver: UpdaterApk | UpdaterIpa | UpdaterCodePush

  constructor(options: Options) {
    this.options = options
    this.driver = null
  }

  private async getLatestVersion() {
    const response = await instance.get(`${this.options.url}?timestamp=${Date.now()}`)

    const latestVersion = semverParse(Device.isIOS ? response.data.ipa_version : response.data.apk_version)
    const isSoft = latestVersion.build.includes('soft')

    if (!isSoft && this.options.storeUrl) {
      const storeResponse = await instance.get(`${this.options.storeUrl}&timestamp=${Date.now()}`)
      if (storeResponse.data.results && storeResponse.data.results.length) {
        const storeVersion = semverParse(storeResponse.data.results[0].version)
        if (satisfies(storeVersion.version, `= ${latestVersion.version}`)) {
          return latestVersion
        }
      } else {
        Sentry.log('App not found : ' + this.options.url)
      }
    } else {
      return latestVersion
    }
  }

  public async checkForUpdate() {
    const { enabled } = this.options

    try {
      const currentVersion = semverParse(this.options.version)
      let remoteVersion = await this.getLatestVersion()
      if (!remoteVersion) return null

      if (satisfies(currentVersion.version, `>= ${remoteVersion.version}`)) {
        this.info = null
        return null
      }

      const historyResponse = await instance.get(`${this.options.history}?timestamp=${Date.now()}`)
      const isSoft = remoteVersion.build.includes('soft')
      if (isSoft) {
        const latestBinaryVersion = semverParse(historyResponse?.data?.find(item => item.version.includes('hard'))?.version)
        if (satisfies(latestBinaryVersion.version, `> ${currentVersion.version}`)) {
          remoteVersion = latestBinaryVersion
          enabled.app = false
        }
      }

      const historyRange = historyResponse?.data?.filter(
        (item) => satisfies(item.version, `<= ${remoteVersion.version} > ${currentVersion.version}`)
      )

      const isOutdatedMajor = remoteVersion.major > currentVersion.major
      if (isOutdatedMajor) {
        remoteVersion.version = `${remoteVersion.major}.0.0`
      }

      const historyCurrent = historyRange.find(
        (item) => satisfies(item.version, `${remoteVersion.version}`)
      )
      if (!historyCurrent) {
        return null
      }
      if (isSoft && enabled.app) {
        this.driver = new UpdaterCodePush(this.options, historyCurrent)
      } else if (enabled.apk) {
        this.driver = new UpdaterApk(this.options, historyCurrent)
      } else if (enabled.ipa) {
        this.driver = new UpdaterIpa(this.options, historyCurrent)
      }

      if (!this.driver || !await this.driver.checkForUpdate(remoteVersion)) {
        this.driver = null
        this.info = null
        return null
      }

      this.info = Object.assign({}, remoteVersion, {
        promo: historyRange,
        type: this.driver.type,
        force: remoteVersion.build.includes('force')
      })

      return Object.assign({}, this.info)
    } catch (error) {
      Sentry.log(`[Updater]: ${JSON.stringify({ error })}`)
      console.error('[Updater]:', error)
      return null
    }
  }

  public download(params) {
    if (this.driver && this.type !== 'app-store') {
      return this.driver.download(params)
    }
    return null
  }

  public async install() {
    if (this.driver) {
      await this.driver.install()
    }
  }

  public get version() {
    return this.info && this.info.version
  }

  public get type() {
    return this.info && this.info.type
  }

  public get force() {
    return this.info && this.info && this.info.force
  }

}
