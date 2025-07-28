import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore'

import { StoreRef } from '@models'
import { ErrorHandler, Logger } from '../index'

export type TPokerTvFeedback = {
  visibilityCount: number
  lastSeenTimestamp?: number
  segmentName: string
  feedbackSubmitted?: boolean
}

export type TVideoFeedbackList = {
  [videoId: string]: {
    visibilityCount: number
    lastSeenTimestamp: number
  }
}

export type FirestoreUserDataType = {
  appSessionCount?: number
  aofBuyInCount?: number
  wptWinnerModalSeenCount?: number
  evCashoutInfoPopupCount?: number
  aicInfoPopUpCount?: number
  showNewEvConfig?: boolean
  showNewIRitConfig?: boolean
  ofcRewardViewCount?: number
  ofcTipEnterFantasyCount?: number
  ofcTipReFantasyCount?: number
  ofcTipGameTypeCount?: number
  chipsOffloadInfoTooltipCount?: number
  ofcTipAutomaticPlacementCount?: number
  equityOutsTooltipCount?: number
  user_lb_winnings_v2?: ObjectType[]
  poyLeaderboardHomeModalSeenDate?: string
  appReviewData?: {
    lastRequestedTimestamp: number
    requestedCount: number
    lastReviewAction: string
  }
  poker_break?: {
    status: string
    end_date: string
    revert_allowed_after: string
    poker_break_revert_count?: number
  }
  account_status?: string
  kyc_expiry_date?: string
  personalisedTarget?: ObjectType[]
  tournament_awards_details?: {
    img: string
    no_of_participants: number
    tournament_name: string
    tournament_start_date: string
    user_rank: number
    winnings: number
  }[]
  trophiesTutorialCount?: number
  npc_freeroll_prize?: {
    tournament_id: number
    tournament_name: string
    gtd_amount: number
    start_datetime: string
    total_registered_players: number
    buy_in_amount: number
    status: string
    server_id: number
    server_url: string
    first_rank_prize: number
  }
  npc_prize?: {
    username: string
    location: string
    img: number
    active_avatar: string
    avatar_external_image?: string
    points: number
    rank: number
    prize: string
    medals: {
      total: number
      gold: number
      silver: number
      bronze: number
    }
  }
  aic?: {
    active_member: boolean
    invited_by: string
    invited_by_username?: string
    avatar_img?: string
    active_avatar?: string
    avatar_external_image?: string
  }
  tdsPromotionPopupViewCount?: number
  aic_membership_details?: {
    aic_active_member: boolean
    is_power_active: boolean
    membership_expiry_date: string
    power_up_start_time: string
    power_up_end_time: string
    power_up_used_count: number
    total_power_up_count: number
  }
  isAicScreenSeen?: boolean
  tableSettingsMobile?: {
    showStackInBBCash: boolean
    showStackInBBTourney: boolean
    sounds: boolean
    emojiSounds: boolean
    dealerVoice: boolean
    vibration: boolean
    tableBettingSettings: {
      preFlopFirst: number
      preFlopSecond: number
      preFlopThird: number
      bettingFirst: number
      bettingFirstNumerator: number
      bettingFirstDenominator: number
      bettingSecond: number
      bettingSecondNumerator: number
      bettingSecondDenominator: number
      bettingThird: number
      bettingThirdNumerator: number
      bettingThirdDenominator: number
    }
    tableThemeSettings: {
      backgroundType: string
      backCardType: string
      frontCardType: string
    }
    tableThemeOfcSettings: {
      backgroundType: string
      backCardType: string
      frontCardType: string
    }
    chatSettings: {
      muteSpectator: boolean
      hideChatBubble: boolean
      muteAll: boolean
    }
  }
  modalSeenData?: {
    ofcDate?: string
  }
  pokerTvFeedback?: TPokerTvFeedback
  videoFeedbackList?: TVideoFeedbackList
  pokerTvVideoRecommendation?: number
  tourneyRegisterRequest?: { [key: number]: number }
}
export type FirestoreUserDataTypeKeys = keyof FirestoreUserDataType

export type FirestoreGlobalGameType = {
  online_player_count: {
    [key: string]: {
      user_count: number
    }
  }
}

export type FirestoreGlobalGameCashType = {
  total_players: number
}

export type FirestoreOutageDataType = {
  icon: string
  title: string
  message: string
  isDismissable: boolean
}

export type FirestoreGlobalAppConfigType = {
  configVersion?: number
}

export interface FirestoreNPCTopRankers {
  [key: string]: {
    npc_points: number
    npc_rank: number
    user_state: string
    username: string
  }
}

export interface FirestoreNPCSeatedUsers {
  [key: string]: boolean
}

export const Firestore = {

  init: (): void => {
    ErrorHandler.addBreadcrumb('Firestore::init')
    firestore().settings({ persistence: true })
  },

  /**
   *  This method can be used to fetch user-specific data from the firestore.
   */
  getUserData: (onResult: (value: FirestoreUserDataType) => void): (() => void) | null => {
    try {
      const userDoc = firestore().collection('user').doc(String(StoreRef.store?.AuthStore.userId))
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const userData = documentSnapshot?.exists && documentSnapshot?.data()
        if (userData) {
          ErrorHandler.addBreadcrumb(`Firestore::getUserData - ${JSON.stringify(userData)}`)
          if (userData.user_lb_winnings) {
            userDoc.set({ user_lb_winnings: firestore.FieldValue.delete() }, { merge: true })
          }
          onResult(userData as FirestoreUserDataType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getUserData - userData not available')
          onResult({})
        }
      }

      const onError = (error: Error): void => Logger.error(`Firestore::getUserData - error: ${error}`, error)

      return userDoc.onSnapshot(onResultHandler, onError)
    } catch (error) {
      Logger.error(`Firestore::getUserData - error: ${error}`, error)
    }
    return null
  },

  /**
   *  This method can be used to fetch global app config data, which is common for all users from the firestore.
   */
  getGlobalAppConfigData: (onResult: (value: FirestoreGlobalAppConfigType) => void): (() => void) | null => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const globalAppConfigData = documentSnapshot?.exists && documentSnapshot?.data()
        if (globalAppConfigData) {
          ErrorHandler.addBreadcrumb(`Firestore::getGlobalAppConfigData - ${JSON.stringify(globalAppConfigData)}`)
          onResult(globalAppConfigData as FirestoreGlobalAppConfigType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getGlobalAppConfigData - userData not available')
          onResult({})
        }
      }
      const onError = (error: Error): void => ErrorHandler.addBreadcrumb(`Firestore::getGlobalAppConfigData - error: ${error}`)
      return firestore().collection('global_data').doc(String('mobile_app_config')).onSnapshot(onResultHandler, onError)

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::getGlobalAppConfigData - error: ${error}`)
    }
    return null
  },

  updateUserData: async (userData: FirestoreUserDataType): Promise<void> => {
    try {
      if (StoreRef.store?.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(StoreRef.store.AuthStore.userId))
        if (userDoc) {
          await userDoc.set(userData, { merge: true })
        } else {
          ErrorHandler.addBreadcrumb('Firestore::updateUserData - userData not available')
        }
      }
    } catch (error) {
      Logger.error(`Firestore::updateUserData - error: ${error}`, error)
    }
  },

  deleteUserData: async (userDataKeys: FirestoreUserDataTypeKeys[]): Promise<void> => {
    try {
      if (StoreRef.store?.AuthStore.userId) {
        const userDoc = firestore().collection('user').doc(String(StoreRef.store.AuthStore.userId))
        if (userDoc) {
          const keyMap = {}
          userDataKeys.forEach((key) => {
            keyMap[key] = firestore.FieldValue.delete()
          })
          await userDoc.set(keyMap, { merge: true })
        } else {
          ErrorHandler.addBreadcrumb('Firestore::deleteUserData - userData not available')
        }
      }
    } catch (error) {
      Logger.error(`Firestore::deleteUserData - error: ${error}`, error)
    }
  },

  /**
   *  This method can be used to fetch global data, which is common for all users from the firestore.
   */
  getGlobalGameData: (onResult: (value: FirestoreGlobalGameType) => void): (() => void) | null => {

    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const globalGameData = documentSnapshot?.exists && documentSnapshot?.data()
        if (globalGameData) {
          ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameData - ${JSON.stringify(globalGameData)}`)
          onResult(globalGameData as FirestoreGlobalGameType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getGlobalGameData - global game data not available')
          onResult({ online_player_count: {} })
        }
      }
      const onError = (error: Error): void => ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameData - error: ${error}`)
      firestore().collection('global_data').doc('game_engine')?.get().then(onResultHandler).catch(onError)

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameData - error: ${error}`)
    }
    return null
  },

  /**
   *  This method can be used to fetch global data for cash tables, which is common for all users from the firestore.
   */
  getGlobalGameDataCash: (onResult: (value: FirestoreGlobalGameCashType) => void): (() => void) | null => {
    // TODO: To be removed after server code is deployed on cash server.
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const globalGameDataCash = documentSnapshot?.exists && documentSnapshot?.data()
        if (globalGameDataCash) {
          ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameDataCash - ${JSON.stringify(globalGameDataCash)}`)
          onResult(globalGameDataCash as FirestoreGlobalGameCashType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getGlobalGameDataCash - global game data not available')
          onResult({ total_players: 0 })
        }
      }
      const onError = (error: Error): void => ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameDataCash - error: ${error}`)
      firestore().collection('global_data').doc('game')?.get().then(onResultHandler).catch(onError)

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::getGlobalGameDataCash - error: ${error}`)
    }
    return null
  },

  getOutageData: (onResult: (value: FirestoreOutageDataType) => void): (() => void) | null => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const outageData = documentSnapshot?.exists && documentSnapshot?.data()
        if (outageData) {
          ErrorHandler.addBreadcrumb(`Firestore::getOutageData - ${JSON.stringify(outageData)}`)
          onResult(outageData as FirestoreOutageDataType)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getOutageData - outageData not available')
        }
      }

      const onError = (error: Error): void => Logger.log(`Firestore::getOutageData - error: ${error}`)

      return firestore().collection('outages').doc('mobile').onSnapshot(onResultHandler, onError)
    } catch (error) {
      Logger.error(`Firestore::getOutageData - error: ${error}`, error)
    }
    return null
  },

  getNPCRankHolder: (onResult: (value: FirestoreNPCTopRankers) => void): (() => void) | null => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const npcData = documentSnapshot?.exists && documentSnapshot?.data()
        if (npcData) {
          ErrorHandler.addBreadcrumb(`Firestore::getNPCRankHolder - ${JSON.stringify(npcData)}`)
          onResult(npcData?.top_rankers as FirestoreNPCTopRankers)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getNPCRankHolder - npc rank list not available')
        }
      }
      const onError = (error: Error): void => ErrorHandler.addBreadcrumb(`Firestore::getNPCRankHolder - error: ${error}`)
      return firestore().collection('global_data').doc(String('npc_lb_rank_holders')).onSnapshot(onResultHandler, onError)

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::getNPCRankHolder - error: ${error}`)
    }
    return null
  },

  getNPCSeatedUsers: (onResult: (value: FirestoreNPCSeatedUsers) => void): (() => void) | null => {
    try {
      const onResultHandler = (documentSnapshot: FirebaseFirestoreTypes.DocumentSnapshot): void => {
        const npcData = documentSnapshot?.exists && documentSnapshot?.data()
        if (npcData) {
          ErrorHandler.addBreadcrumb(`Firestore::getNPCSeatedUsers - ${JSON.stringify(npcData)}`)
          onResult(npcData as FirestoreNPCSeatedUsers)
        } else {
          ErrorHandler.addBreadcrumb('Firestore::getNPCSeatedUsers - npc seated users not available')
        }
      }
      const onError = (error: Error): void => ErrorHandler.addBreadcrumb(`Firestore::getNPCSeatedUsers - error: ${error}`)
      return firestore().collection('global_data').doc(String('npc_seated_users')).onSnapshot(onResultHandler, onError)

    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::getNPCSeatedUsers - error: ${error}`)
    }
    return null
  },

  updateNPCSeatedUser: async (data: { [key: string]: string }): Promise<void> => {
    try {
      const doc = firestore().collection('global_data').doc(String('npc_seated_users'))
      if (doc) {
        await doc.set(data, { merge: true })
      } else {
        ErrorHandler.addBreadcrumb('Firestore::updateNPCSeatedUser - seated users not available')
      }
    } catch (error) {
      ErrorHandler.addBreadcrumb(`Firestore::updateNPCSeatedUser - error: ${error}`)
    }
  }
}
