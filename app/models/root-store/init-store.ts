import { onSnapshot } from 'mobx-state-tree'

import { Storage } from '@utils'
import { Sentry } from '@services'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

import { Environment } from '../environment'
import { RootStore, RootStoreModel } from './root-store'
import { initialListSwitchItems } from '../poker-tables'

/**
 * The key we'll be saving our state as within async storage.
 */
const ROOT_STATE_STORAGE_KEY = 'root'

/**
 * Set up the environment that all the models will be sharing.
 *
 * The environment includes other functions that will be picked from some
 * models that get created later. This is how we loosely couple things
 * like events between models.
 */
export const createEnvironment = () => {
  return new Environment()
}

let rootStore: RootStore

const storesToBackup = [
  'PokerTables',
  'AuthStore',
  'AppBannersStore',
  'AppConfigStore',
  'HomeTourneysListStore',
  'HomeCashGamesGroupsStore',
  'HomeSitAndGoListStore',
  'CashierStore',
  'ReferralStore',
  'AppStaticConfigStore',
  'AppAssetsConfigStore',
  'AudioPlayerStore',
  'UserStore',
  'BiometricsStore',
  'AppStateStore',
  'PokerShuffledStore'
]

if (!Device.isRelease) {
  storesToBackup.push('DebuggerStore')
}

function migrateBetOptionLabel(betOptions: Array<number | string>) {
  if (betOptions.length && typeof betOptions[0] === 'string') {
    return betOptions
  }
  const data = {
    20: '1/5Pot',
    25: '1/4Pot',
    33.33: '1/3Pot',
    40: '2/5Pot',
    50: '1/2Pot',
    60: '3/5Pot',
    66.67: '2/3Pot',
    75: '3/4Pot',
    80: '4/5Pot',
    100: 'Pot',
    150: '1.5Pot',
    200: '2Pot',
  }

  return betOptions.map((option) => data[option])
}

function migrateBetOptions(betOptions: Array<{ isSelected: boolean; label: string; value: number }>) {
  if (betOptions.length && typeof betOptions[0].value !== 'number') {
    return betOptions
  }

  const data = {
    20: { numerator: 1, denominator: 5 },
    25: { numerator: 1, denominator: 4 },
    33.33: { numerator: 1, denominator: 3 },
    40: { numerator: 2, denominator: 5 },
    50: { numerator: 1, denominator: 2 },
    60: { numerator: 3, denominator: 5 },
    66.67: { numerator: 2, denominator: 3 },
    75: { numerator: 3, denominator: 4 },
    80: { numerator: 4, denominator: 5 },
    100: { numerator: 1, denominator: 1 },
    150: { numerator: 3, denominator: 2 },
    200: { numerator: 2, denominator: 1 },
  }

  return betOptions.map((option) => ({ ...option, value: data[option.value] }))
}

function migrateSettingsOptions(settingOptions: Array<{ isSelected?: boolean; title: string; desc?: string; values?: string[] }>) {
  if (settingOptions.length !== initialListSwitchItems.length) {
    settingOptions.splice(5, 0, initialListSwitchItems[5])
  }
  return settingOptions
}

function migrateStackBBSettingsOptions(settingOptions: Array<{ isSelected?: boolean; title: string; desc?: string; values?: string[] }>) {
  if (settingOptions.length !== initialListSwitchItems.length || settingOptions[1]?.desc !== initialListSwitchItems[1]?.desc) {
    if (settingOptions[1].isSelected) initialListSwitchItems[1].values.push('Tourney')
    if (settingOptions[2].isSelected) initialListSwitchItems[1].values.push('CashGame')

    settingOptions.splice(1, 2, initialListSwitchItems[1])
  }

  return settingOptions
}

function migrateAppConfigStore(appConfigStore) {
  const _appConfigStore = {
    tournamentList: [],
    sitAndGoList: [],
    freeRollList: [],
    privateTablesList: [],
    cashGamesList: [],
    allinOrFoldList: [],
    leaderboardTournamentList: [],
    leaderboardCashList: [],
    tinyCarousel: { tinyCarousel1: [{}, {}, {}] },
    tournamentTabs: {},
    referFriendBanner: {},
    referFriendBannerHowItWorks: {},
    tinyCarouselNew: [],
    homeBanners: {
      homeLobbyBanners: [],
      homePopularFormats: [],
      homeFreeGameFormats: [],
      homeFunFormats: [],
      homeSpecialHighlight: [],
      homeFeatured: [],
      homeOffers: [],
      homeAllGames: [],
      homeFooterImage: [],
      homeSocialIcons: [],
      homeBaaziStore: [],
      homeTinyCarousel: [],
      homeVideos: [],
      homeLearnVideos: [],
      homeHowToPlay: [],
      homeSpecialHighlight2: [],
      homeSpecialHighlight3: [],
    },
    rafTestimonial: [],
    cashierBanners: [],
    pokerSchoolIntroConfigData: {},
  }
  Object.keys(_appConfigStore).forEach((key) => {
    if (key === 'homeBanners') {
      Object.keys(_appConfigStore['homeBanners']).forEach((k) => {
        _appConfigStore['homeBanners'][k] = appConfigStore[k]
      })
    } else {
      _appConfigStore[key] = appConfigStore[key]
    }
  })
  return _appConfigStore
}

export async function initStore() {
  if (!rootStore) {
    let dataFromStorage
    const env = createEnvironment()
    console.log('afterenv')
    try {
      dataFromStorage = (await Storage.load(ROOT_STATE_STORAGE_KEY, false)) as RootStore
      if (dataFromStorage) {
        Storage.remove(ROOT_STATE_STORAGE_KEY, false)
      } else {
        dataFromStorage = {}
        for await (const store of storesToBackup) {
          const storeData = (await Storage.load(`${ROOT_STATE_STORAGE_KEY}.${store}`, false)) as RootStore
          if (storeData) {
            dataFromStorage[store] = storeData
          }
        }
      }
      if (dataFromStorage?.PokerTables?.pokerTableSettings) {
        dataFromStorage.PokerTables.pokerTableSettings.betOptionsLabels = migrateBetOptionLabel(
          dataFromStorage.PokerTables.pokerTableSettings.betOptionsLabels,
        )
        dataFromStorage.PokerTables.pokerTableSettings.currentSettings.betOptions = migrateBetOptions(
          dataFromStorage.PokerTables.pokerTableSettings.currentSettings.betOptions,
        )
        dataFromStorage.PokerTables.pokerTableSettings.currentSettings.settingOptions = migrateSettingsOptions(
          dataFromStorage.PokerTables.pokerTableSettings.currentSettings.settingOptions,
        )
        dataFromStorage.PokerTables.pokerTableSettings.currentSettings.settingOptions = migrateStackBBSettingsOptions(
          dataFromStorage.PokerTables.pokerTableSettings.currentSettings.settingOptions,
        )
      }

      if (dataFromStorage?.AppStaticConfigStore?.uatConfig?.uatEnabled) {
        config.SFS_SERVER.address = config.SFS_SERVER.SFS_ADDRESS_UAT
        config.POKER_NEW_GAME_BASE_URL = config.POKER_NEW_GAME_BASE_URL_UAT
        config.SFS_SERVER.useSSL = true
      }

      if (dataFromStorage?.PokerTables) {
        dataFromStorage.PokerTables = {
          pokerTableSettings: dataFromStorage?.PokerTables.pokerTableSettings,
          emojiUsed: dataFromStorage?.PokerTables.emojiUsed,
          recentlyPlayedCashGames: dataFromStorage?.PokerTables.recentlyPlayedCashGames,
        }
      }

      if (dataFromStorage?.AppConfigStore && dataFromStorage.AppConfigStore.homeBanners === undefined) {
        dataFromStorage.AppConfigStore = migrateAppConfigStore(dataFromStorage?.AppConfigStore)
      }

      rootStore = RootStoreModel.create(dataFromStorage, env)

      rootStore = RootStoreModel.create(dataFromStorage, env)
    } catch (e) {
      Sentry.log(`Initial root store error: ${e}`)
      rootStore = RootStoreModel.create({}, env)
    }

    storesToBackup.forEach((store) => {
      onSnapshot(rootStore[store], (snapshot: any) => {
        let save = snapshot
        if (store === 'PokerTables') {
          save = {
            pokerTableSettings: snapshot.pokerTableSettings,
            emojiUsed: snapshot.emojiUsed,
            recentlyPlayedCashGames: snapshot.recentlyPlayedCashGames,
          }
        }
        Storage.save(`${ROOT_STATE_STORAGE_KEY}.${store}`, save, false)
      })
    })
  }
  return rootStore
}
