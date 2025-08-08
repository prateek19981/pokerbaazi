import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Alert, BackHandler, NativeEventSubscription, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  AndroidUtils,
  appTrackingTransparency,
  deeplinkNavigate,
  Device,
  ExpoAudioPlayer,
  getAppInstanceId,
  initBranch,
  initPlotline,
  IOSUtils,
  logoutPlotline,
  pendingDeeplink,
  preloadRemoteImages,
  preloadTourneyNotificationImages,
  pushNotificationPermission,
  RequestTrace,
  Storage,
  TRACE_TYPE,
  trackScreenView
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { CleverTap, getFirebaseNotificationToken, Logger, PubSubService, RNChangeIconService } from '@services'

import { AppLanguage } from '../../models/app-state'
import { HomeScreenMain } from './components'

import { makeStyles } from './lobby-home.styles'
import { APP_ICONS, WHATSAPP_INSTALLED_STATUS } from '@constants'
import { useLinking } from '../../utils/custom-hooks/useLinking'
import { APP_LAUNCH_PRELOAD_REMOTE_IMAGES } from '../../assets/preload-image'

const HINDI_LANGUAGE = ['hi_US', 'hi-US', 'hi_IN', 'hi-IN']

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isRefreshing, setRefreshing] = useState(false)
  const [isInitialConfigLoading, setIsInitialConfigLoading] = useState(true)
  const { isHomeAudioPlayed, setIsHomeAudioPlayed } = store.AppStateStore
  const isInitialDataFetched = useRef(false)
  const isExitingApp = useRef(false)
  const isFocused = useIsFocused()
  const { homeMusicConfig, fullHomeConfig, missionsConfig, myTicketsConfig, specialThemeAnthemConfigV2 } = store.AppStaticConfigStore
  const homeConfigTheme = fullHomeConfig?.homeConfig?.theme?.lightTheme || {}
  const { isBiometricVerified } = store.BiometricsStore
  const { isTournamentsDataAvailable } = store.TrophyCabinetStore
  const isAicScreenSeen = store.AppStateStore.isAicScreenSeen
  const { aicMemberData, isAicDataFetched } = store.AICStore
  const { isAicEnabled } = store.AppStaticConfigStore.aicConfig
  const userId = store.AuthStore.userId

  const subscriptions = useRef<(FunctionType | null)[]>([])
  const hardwareBackListener = useRef<NativeEventSubscription | null>(null)

  const changeAppIcon = async (isAicMemberActive: boolean): Promise<void> => {
    try {
      const { enabled, iconName: baseIconKey } = store.AppStaticConfigStore.appIconConfig

      const rawIconName = await RNChangeIconService.getAppIcon()
      const isAicIcon = rawIconName.includes('AIC')
      let currentIconKey = rawIconName.replace(/^AppIcon-/, '')
      currentIconKey = currentIconKey == 'AppIcon' ? 'Default' : currentIconKey

      if (!enabled) {
        const desiredIcon = isAicIcon && isAicMemberActive ? APP_ICONS.AIC : APP_ICONS.DEFAULT
        const iconToChange = desiredIcon[Device.isAndroid ? 'ANDROID' : 'IOS']?.replace(/^AppIcon-/, '')
        if (iconToChange != currentIconKey) {
          RNChangeIconService.changeAppIcon(desiredIcon)
        }
      }
      else {
        const desiredIconKey = isAicMemberActive && isAicIcon ? `${baseIconKey}AIC` : baseIconKey
        const desiredIcon = (desiredIconKey in APP_ICONS) ? APP_ICONS[desiredIconKey] : (isAicIcon && isAicMemberActive) ? APP_ICONS.AIC : APP_ICONS.DEFAULT
        const iconToChange = desiredIcon[Device.isAndroid ? 'ANDROID' : 'IOS']?.replace(/^AppIcon-/, '')
        if (iconToChange != currentIconKey) {
          RNChangeIconService.changeAppIcon(desiredIcon)
        }
      }
    } catch (error) {
      console.log('Failed to update app icon:', error)
    }
  }

  const getRequiredDetails = async (initialDataFetched: boolean): Promise<void> => {
    await store.ReferralStore.fetchRefreeReferrerInfo()
    store.CashierStore.getCashierData(false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code', 'current_lb_stats_v2', 'ftd_details', 'account_detail', 'deposit_code_with_ticket']
    if (!initialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus()
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails('Home', params)
    const aicdata = await store.UserStore.getActivePromotions('Home', { personalise_target_data: true, aic_member_data: true })
    changeAppIcon(aicdata?.aicActiveMember)
    store.AppStateStore.fetchGlobalGameData()
    // TODO: Will fetch these details from Profile API once the changes are done in API
    /**
     * Make the API call only in case Missions are enabled in Config
     */
    if (missionsConfig?.missionsEnabled) {
      await store.MissionsStore.fetchActiveMissions()
    }
    // Check to send app instance id
    const appInstanceId = await getAppInstanceId()
    if (appInstanceId && store.UserStore.personalInformation?.appInstanceId !== appInstanceId) {
      await store.UserStore.updateAppInstanceId({ app_instance_id: appInstanceId })
    }
    await store.PoyLeaderboardStore.fetchPoyUserData()
    store.PoyLeaderboardStore.shouldShowPoyHomeModal()
    if (!store.ReferralStore.isModalSeenToday()) {
      await store.ReferralStore.fetchRefreeReferrerEarning()
    }

    if (store.ReferralStore.whatsappInstalledStatus === WHATSAPP_INSTALLED_STATUS.NOT_CHECKED) {
      store.ReferralStore.checkIsWhatsappInstalled()
    }
    store.UserStore.updateReKycStatus()
    store.UserStore.shouldShowReKycModal()

    //NPC
    store.NPCStore.shouldShowNpcModals()
    // AIC
    if (isHomeAudioPlayed || !(homeMusicConfig.enabled && homeMusicConfig.audioUrl && store.AudioPlayerStore.playOnLaunch))
      store.AICStore.shouldShowInviteModal()

    if (store.TrophyCabinetStore?.shouldShowVideoPopUp) {
      store.TrophyCabinetStore?.setIsTrophyVideoVisible(true)
    }
  }

  const getAppConfig = useRef(async (): Promise<void> => {
    setRefreshing(true)
    await store.AppStaticConfigStore.fetchAppStaticConfig(true)
    setRefreshing(false)
    getRequiredDetails(false)
  }).current

  const handleDeviceLanguage = (): void => {
    const deviceLanguage = Device.isIOS ? IOSUtils.getDeviceDefaultLanguage() : AndroidUtils.getDeviceDefaultLanguage()
    if (HINDI_LANGUAGE.includes(deviceLanguage) && store.AppStateStore.appLanguage !== AppLanguage.HINDI) {
      store.AppStateStore.toggleAppLanguage()
    }
  }

  const playHomeMusic = useCallback(async (): Promise<void> => {
    console.log('playHomeMusic', JSON.stringify({ homeMusicConfig, specialThemeAnthemConfigV2 }, null, 2))
    // Only play home music if special theme anthem is not enabled to prevent double audio
    if (homeMusicConfig.enabled && homeMusicConfig.audioUrl && store.AudioPlayerStore.playOnLaunch && !specialThemeAnthemConfigV2?.enabled) {
      await ExpoAudioPlayer.loadSound(homeMusicConfig.audioUrl, homeMusicConfig.autoPlay, homeMusicConfig.loop)
      ExpoAudioPlayer.setSoundProgressListener(homeMusicConfig.audioUrl, (progress) => {
        if (progress.isLoaded && progress.didJustFinish) {
          setIsHomeAudioPlayed(true)
          store.AICStore.shouldShowInviteModal()
        }
      })
    }
    else setIsHomeAudioPlayed(true)
  }, [homeMusicConfig, setIsHomeAudioPlayed, specialThemeAnthemConfigV2, store.AICStore, store.AudioPlayerStore.playOnLaunch])

  const navigateToAic = useRef((): void => {
    navigation.navigate('AICScreen')
  }).current

  const onBackPress = useRef(() => {
    if (isExitingApp.current) {
      BackHandler.exitApp()
      return true
    }

    Alert.alert('Hold on!', translate('commonMessages.exitPokerbaazi'), [
      { text: 'Cancel', onPress: (): null => null, style: 'cancel' },
      {
        text: 'YES',
        onPress: (): void => {
          isExitingApp.current = true
          BackHandler.exitApp()
        }
      }
    ])
    return true
  }).current

  useLinking()

  useEffect(() => {
    if (store.BiometricsStore.shouldShowBiometricDialog) {
      store.BiometricsStore.enableBiometricsOnLogin()
    }
  }, [store.AppStateStore.appSessionCount, store.BiometricsStore.shouldShowBiometricDialog, store.BiometricsStore])

  useEffect(() => {
    (async (): Promise<void> => {
      if (isBiometricVerified) {
        trackScreenView('Home')
        subscriptions.current.push(initBranch())

        // To resume clevertap in-app notifications once the app has initialised
        CleverTap.resumeInAppNotification()
        // Get permission for notifications on Android 13 or higher
        pushNotificationPermission()

        if (pendingDeeplink.navigationData) {
          deeplinkNavigate(pendingDeeplink.navigationData)
          pendingDeeplink.navigationData = null
        }
        const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

        if (Device.isAndroid) {
          CleverTap.getNotificationData(deeplinkNavigate)
        }

        if (iosNotification) {
          deeplinkNavigate(iosNotification)
          Storage.remove('IOS_NOTIFICATION', false)
        }

        // Init plotline
        initPlotline(navigation, store)
        playHomeMusic()
      }
      else setIsHomeAudioPlayed(true)
    })()
  }, [isBiometricVerified])

  useEffect(() => {
    if (isBiometricVerified) {
      if (store.AppStaticConfigStore?.winnersModuleConfig?.enabled && Boolean(store.AppStateStore.fsUserData)) {
        store.TournamentWinnersStore.shouldShowConfigWinnerModal()
        store.TournamentWinnersStore.shouldShowWinnerModal()
        store.TournamentWinnersStore.shouldShowGoatWinnerModal()
        store.TournamentWinnersStore.shouldShowWPTWinnerModal()
      }
    }
  }, [isBiometricVerified, Boolean(store.AppStateStore.fsUserData)])

  useEffect(() => {
    if (!isTournamentsDataAvailable && store.AppStateStore.fsUserData) {
      store.TrophyCabinetStore.setLastAddedSession()
    }
  }, [isBiometricVerified, store.AuthStore?.avatarId, Boolean(store.AppStateStore.fsUserData)])

  useEffect(() => {
    if (isFocused && store.AppStateStore.fsUserData) {
      store.OfcRewardsStore.getOfcPromotionNudges()
    }
  }, [isFocused, Boolean(store.AppStateStore.fsUserData)])

  useEffect(() => {
    if (isFocused) {
      store.AppStateStore.fetchGlobalGameData()
      store.AppInboxStore.clearStore()
      store.TrophyCabinetStore.fetchAwardsAvailable(store.AuthStore.userId)
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
      hardwareBackListener.current = BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      hardwareBackListener.current?.remove()
    }
    return (): void => {
      hardwareBackListener.current?.remove()
    }
  }, [isFocused])

  useEffect(() => {
    if (isAicEnabled && isAicDataFetched && !isAicScreenSeen && !aicMemberData?.aicMember) {
      navigateToAic()
    }
  }, [isAicScreenSeen, aicMemberData, isAicDataFetched])

  useEffect(() => {
    (async (): Promise<void> => {
      try {
        // pre-load remote images
        RequestTrace.startCustomTrace(TRACE_TYPE.HOME_PAGE_LOAD_TIME)
        preloadRemoteImages(APP_LAUNCH_PRELOAD_REMOTE_IMAGES)
        preloadTourneyNotificationImages() // preload micro notification assets
        appTrackingTransparency()
        subscriptions.current.push(store.AppStateStore.fetchUserFireStoreData())
        subscriptions.current.push(store.AppStateStore.fetchGlobalAppConfigFireStoreData())
        subscriptions.current.push(store.AppStateStore.fetchNPCRankHolders())
        subscriptions.current.push(store.AppStateStore.fetchNPCSeatedUsers())
        setIsInitialConfigLoading(false)
        store.AppBannersStore.fetchAppBanners()
        store.AuthStore.setAutoOpenTrueCallerModal(false)
        const deviceTokenData = await getFirebaseNotificationToken()
        store.AuthStore.updateFirebaseDeviceToken(deviceTokenData)
        handleDeviceLanguage()
        RequestTrace.stopCustomTrace(TRACE_TYPE.HOME_PAGE_LOAD_TIME)
        RequestTrace.stopCustomTrace(TRACE_TYPE.APP_LOAD_TIME)

        // subscribe Centrifuge notification
        PubSubService.subscribeEvent('common:pb_app_notifications', ({ data }) => store.ToasterStore.showTourneyNotification(data))
        PubSubService.subscribeEvent(`in_app_notifications:TK#${userId}`, ({ data }) => {
          if (data.userId === userId && myTicketsConfig?.myTicketsV2Enabled) {
            store.UserTicketsV2Store.updateNewTicketNudge(true)
            const isActive = store.PokerTables?.activeTable?.isActive
            if (isActive) {
              store.ToasterStore.showMyTicketsNudge()
            }

          }
        })
      } catch (error) {
        Logger.error(`LobbyHome::Mount - error: ${error}`, error)
      }
    })()
    return (): void => {
      subscriptions.current?.forEach(unsubscribe => unsubscribe?.())
      logoutPlotline()
      PubSubService.unsubscribeEvent('common', 'pb_app_notifications')
      PubSubService.unsubscribeEvent('in_app_notifications', `TK#${userId}`)
      PubSubService.disconnect()
    }
  }, [])

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <HomeScreenMain isRefreshing={isRefreshing} onRefresh={getAppConfig} isLoading={isInitialConfigLoading} />
    </View>
  )
})
