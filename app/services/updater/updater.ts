import { Device, Storage } from '@utils'
import { UpdaterInfo, Options } from './types'
import { UpdaterApk } from './update-apk'
import { UpdaterIpa } from './update-ipa'
import { UpdaterCodePush } from './update-code-push'
import { isSkippedVersion } from './utils'
import axios from 'axios'
import satisfies from 'semver/functions/satisfies'
import semverParse from 'semver/functions/parse'
import { Sentry } from '../sentry'

const ROOT_STORAGE_KEY = 'UPDATE_VERSION_SKIP'

const instance = axios.create({ timeout: 5000 })

export class Updater {
  public info: UpdaterInfo | null
  private readonly options: Options
  public driver: UpdaterApk | UpdaterIpa | UpdaterCodePush
  private skippedVersions: { [key: string]: string[] }

  constructor(options: Options) {
    this.options = options
    this.driver = null
    this.skippedVersions = {}
  }

  private async getLatestVersion() {
    if (Device.isIOS && Device.isRelease) {
      const response = await instance.get(`${this.options.url}&timestamp=${Date.now()}`)
      if (response.data.results && response.data.results.length) {
        return semverParse(response.data.results[0].version)
      } else {
        Sentry.log('App not found : ' + this.options.url)
      }
    } else {
      const response = await instance.get(`${this.options.url}?timestamp=${Date.now()}`)
      return semverParse(Device.isIOS ? response.data.ipa_version : response.data.apk_version)
    }
  }

  public async checkForUpdate() {
    const { enabled } = this.options

    try {
      this.skippedVersions = (await Storage.load(ROOT_STORAGE_KEY, false)) || {}

      const currentVersion = semverParse(this.options.version)
      const remoteVersion = await this.getLatestVersion()
      if (!remoteVersion) return null
      const isOutdatedMajor = remoteVersion.major > currentVersion.major
      const isSoft = !isOutdatedMajor && remoteVersion.build.includes('soft')

      if (
        satisfies(currentVersion.version, `>= ${remoteVersion.version}`) ||
        isSkippedVersion(this.skippedVersions, remoteVersion.version)
      ) {
        this.info = null
        return null
      }

      const historyResponse = await instance.get(`${this.options.history}?timestamp=${Date.now()}`)
      const historyRange = historyResponse?.data?.filter(
        (item) => satisfies(item.version, `<= ${remoteVersion.version} > ${currentVersion.version}`)
      )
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

  public async skip() {
    if (!this.force) {
      try {
        if (!this.skippedVersions[this.type]) {
          this.skippedVersions[this.type] = []
        }
        this.skippedVersions[this.type].push(this.version)
        await Storage.save(ROOT_STORAGE_KEY, this.skippedVersions, false)
      } catch (err) {
        Sentry.log(`Updater skip: ${JSON.stringify({ err })}`)
        console.error('Updater skip: ', err)
      }
    }
  }
}
