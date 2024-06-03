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
  pushNotificationPermission,
  RequestTrace,
  Storage,
  trackScreenView
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { CleverTap, ErrorHandler, getFirebaseNotificationToken } from '@services'

import { AppLanguage } from '../../models/app-state'
import { HomeScreenMain } from './components'

import { makeStyles } from './lobby-home.styles'
import { WHATSAPP_INSTALLED_STATUS } from '@constants'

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
  const isInitialDataFetched = useRef(false)
  const isExitingApp = useRef(false)
  const isFocused = useIsFocused()
  const { homeMusicConfig, fullHomeConfig, missionsConfig } = store.AppStaticConfigStore
  const homeConfigTheme = fullHomeConfig?.homeConfig?.theme?.lightTheme || {}
  const { isBiometricVerified } = store.BiometricsStore

  const branchUnsubscribe = useRef<FunctionType | null>(null)
  const fireStoreUnsubscribe = useRef<FunctionType | null>(null)

  const getRequiredDetails = async (initialDataFetched: boolean): Promise<void> => {
    await store.ReferralStore.fetchRefreeReferrerInfo()
    store.CashierStore.getCashierData(false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code', 'personalized_target', 'current_lb_stats_v2', 'ftd_details', 'account_detail']
    if (!initialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus()
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails('Home', params)
    await store.AuthStore.getTotalPlayersNGE()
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

    if (!store.ReferralStore.isModalSeenToday()) {
      await store.ReferralStore.fetchRefreeReferrerEarning()
    }

    if (store.ReferralStore.whatsappInstalledStatus === WHATSAPP_INSTALLED_STATUS.NOT_CHECKED) {
      store.ReferralStore.checkIsWhatsappInstalled()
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

  const playHomeMusic = useCallback((): void => {
    if (homeMusicConfig.enabled && homeMusicConfig.audioUrl && store.AudioPlayerStore.playOnLaunch) {
      ExpoAudioPlayer.load(homeMusicConfig.audioUrl, false, true)
    }
  }, [homeMusicConfig])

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

  useEffect(() => {
    (async (): Promise<void> => {
      if (isBiometricVerified) {
        playHomeMusic()
        trackScreenView('Home')
        branchUnsubscribe.current = await initBranch()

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
        store.TournamentWinnersStore.shouldShowWinnerModal()
      }
    })()
  }, [isBiometricVerified])

  useEffect(() => {
    let hardwareBackListener: NativeEventSubscription
    if (isFocused) {
      store.AppInboxStore.clearStore()
      store.OfcRewardsStore.getOfcPromotionNudges()
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
      hardwareBackListener = BackHandler.addEventListener('hardwareBackPress', onBackPress)
    } else {
      hardwareBackListener?.remove()
    }
    return (): void => {
      hardwareBackListener?.remove()
    }
  }, [isFocused])

  useEffect(() => {
    (async (): Promise<void> => {
      try {
        appTrackingTransparency()
        fireStoreUnsubscribe.current = store.AppStateStore.fetchUserFireStoreData()
        const homePageTrace = await RequestTrace.startTrace('HOME_PAGE_LOAD_TIME', {})
        store.AppStateStore.updateAppSessionCount()
        await store.AppStaticConfigStore.fetchAppStaticConfig()
        setIsInitialConfigLoading(false)
        store.AppBannersStore.fetchAppBanners()
        store.AuthStore.setAutoOpenTrueCallerModal(false)
        const deviceTokenData = await getFirebaseNotificationToken()
        store.AuthStore.updateFirebaseDeviceToken(deviceTokenData)

        handleDeviceLanguage()
        homePageTrace && RequestTrace.endTrace(homePageTrace, {})
        store.AppStaticConfigStore.tournamentConfig?.graphQLlistingEnabled && store.AuthStore.joinTourMainLobby()
      } catch (error) {
        ErrorHandler.log(`LobbyHome::Mount - error: ${error}`)
      }
    })()
    return (): void => {
      fireStoreUnsubscribe.current?.()
      branchUnsubscribe.current?.()
      logoutPlotline()
    }
  }, [])

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <HomeScreenMain isRefreshing={isRefreshing} onRefresh={getAppConfig} isLoading={isInitialConfigLoading} />
    </View>
  )
})
