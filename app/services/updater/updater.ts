import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'

import { codePush, Device } from '@utils'

import { Sentry } from '../sentry'
import { Api } from '../account-api/network/api'

import { Options, UpdaterInfo } from './types'
import { UpdaterCodePush } from './update-code-push'
import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'

export class Updater {
  public info: UpdaterInfo | null
  private readonly options: Options
  public driver: UpdaterApk | UpdaterIpa | UpdaterCodePush

  constructor(options: Options) {
    this.options = options
    this.driver = null
  }

  /**
   * If any update between current version and latest version is a force or a hard,
   * then current update should be force or a hard update.
   * */
  private isForceHardByKey(currentVersion, historyResponse, key: 'force' | 'hard') {
    const latestVersionByKey = historyResponse?.msg?.find(item => item.version.includes(key))?.version
    return !!(
      latestVersionByKey &&
      semverParse(latestVersionByKey)?.version &&
      satisfies(semverParse(latestVersionByKey)?.version, `> ${semverParse(currentVersion)?.version}`)
    )
  }

  private async getLatestVersion() {
    const response = await Api.getAppInfo(`${this.options.url}?timestamp=${Date.now()}`)

    const latestVersion = semverParse(Device.isIOS ? response.msg.ipa_version : response.msg.apk_version)

    const isHard = latestVersion.build.includes('hard')

    if (isHard && this.options.storeUrl) {
      try {
        const storeResponse = await Api.getAppInfo(`${this.options.storeUrl}&timestamp=${Date.now()}`)
        if (storeResponse.msg.results && storeResponse.msg.results.length) {
          const storeVersion = semverParse(storeResponse.msg.results[0].version)
          if (satisfies(storeVersion.version, `= ${latestVersion.version}`)) {
            return latestVersion
          }
        }
      } catch (error) {
        Sentry.log('App store update check error : ' + error)
      }
    } else {
      return latestVersion
    }
  }

  public async checkForUpdate(getFullChangeLog = false) {
    const { enabled } = this.options

    try {
      const currentVersion = semverParse(this.options.version)
      const remoteVersion = await this.getLatestVersion()
      if (!remoteVersion) return null

      const hasLatestVersion = satisfies(currentVersion.version, `>= ${remoteVersion.version}`)

      if (hasLatestVersion && !getFullChangeLog) {
        this.info = null
        return null
      }

      const historyResponse = await Api.getAppInfo(`${this.options.history}?timestamp=${Date.now()}`)
      enabled.app = !hasLatestVersion && !this.isForceHardByKey(currentVersion, historyResponse, 'hard')

      const historyRange = historyResponse?.msg
      const historyCurrent = historyRange.find((item) => satisfies(item.version, `${remoteVersion.version}`))
      if (!historyCurrent) {
        return null
      }

      if (enabled.app) {
        this.driver = UpdaterCodePush.getInstance(this.options, historyCurrent)
      } else if (enabled.apk) {
        this.driver = new UpdaterApk(this.options, historyCurrent)
      } else if (enabled.ipa) {
        this.driver = new UpdaterIpa(this.options, historyCurrent)
      }

      if (!hasLatestVersion && (!this.driver || !await this.driver.checkForUpdate(remoteVersion))) {
        this.driver = null
        this.info = null
        return null
      }

      this.info = Object.assign({}, remoteVersion, {
        promo: historyRange,
        type: this.driver.type,
        force: this.isForceHardByKey(currentVersion, historyResponse, 'force'),
        enabled: !hasLatestVersion,
        silentUpdate: enabled.app && !this.isForceHardByKey(currentVersion, historyResponse, 'force'),
      })

      return Object.assign({}, this.info)
    } catch (error) {
      Sentry.log(`[Updater]: ${JSON.stringify({ error })}`)
      return { networkError: error.name === 'APIError' }
    }
  }

  public download(store) {
    if (this.driver && this.type !== 'app-store') {
      return this.driver.download(store, '')
    }
    return null
  }

  public async install() {
    if (this.driver) {
      await this.driver.install()
    }
  }

  public async downloadAndInstallSilently(params) {
    try {
      if (this.driver && this.type === 'code-push') {
        await this.driver.download(params, codePush.default.InstallMode.ON_NEXT_RESTART)
        // await this.driver.install(codePush.default.InstallMode.ON_NEXT_RESTART)
      }
    } catch (error) {
      Sentry.log(`downloadAndInstallSilently ERROR: ${JSON.stringify(error)}`)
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
