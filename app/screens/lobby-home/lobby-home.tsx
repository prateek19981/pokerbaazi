import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, BackHandler, NativeModules, StatusBar, View } from 'react-native'
import { useFocusEffect, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  AudioPlayerComponent,
  ClevertapNativeDisplay,
  CustomImageBackground,
  CustomTouchableOpacity,
  HeaderAddCashButton,
  HomeScreen,
  IconHeader,
  Nudge,
  ScreenHeader,
} from '@components'
import {
  AppHaptics,
  AudioPlayer,
  CustomSvg,
  deeplinkNavigate,
  Device,
  images,
  initBranch,
  Storage,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackScreenView,
  trackEventCleverTap,
  parseBool,
} from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'

import { makeStyles } from './lobby-home.styles'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(() => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isRefreshing, setRefreshing] = useState(false)
  const [showUpdatePrompt, setShowUpdatePrompt] = useState(parseBool(store?.AppUpdateStore?.updateInfo?.enabled))
  const [isLoaded, setLoaded] = useState(false)
  const isInitialDataFetched = useRef(false)

  const { homeConfig, specialThemeAnthemConfig, ftdHomeTileConfig } = store.AppStaticConfigStore
  const homeConfigTheme = isDark ? homeConfig?.theme?.darkTheme : homeConfig?.theme?.lightTheme
  const { recentlyPlayedCashGames } = store.PokerTables

  const { avatarImage, userNickname = '' } = store.AuthStore
  const { isNewNotificationsAvailable } = store.UserNotificationsStore
  const { lastTransaction } = store.PaymentStore
  const { ftdBonus, isUsernameChangeAllowed } = store.UserStore

  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode && ftdHomeTileConfig.showBannerOnHome
  const branchUnsubscribe = useRef(null)

  const getRequiredDetails = async (isInitialDataFetched) => {
    store.CashierStore.getCashierData(false, false)
    const params = ['daily_lb_winnings', 'username_status', 'post_signup_bonus_code']
    if (ftdHomeTileConfig?.showBannerOnHome) {
      params.push('ftd_details')
    }
    if (!isInitialDataFetched) {
      store.CashierStore.getPendingBonus(true)
      store.UserNotificationsStore.getNotificationsStatus('Lobby-home')
      params.push('personal_info')
    }
    await store.UserStore.getProfileDetails('Home', params)
  }

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert('Hold on!', translate('commonMessages.exitPokerbaazi'), [
          {
            text: 'Cancel',
            onPress: () => null,
            style: 'cancel',
          },
          { text: 'YES', onPress: () => BackHandler.exitApp() },
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, []),
  )

  useEffect(() => {
    if (isFocused) {
      getRequiredDetails(isInitialDataFetched.current)
      isInitialDataFetched.current = true
    }
  }, [isFocused])

  useEffect(() => {
    StatusBar.setBarStyle(isFocused ? (isDark ? 'light-content' : 'dark-content') : 'light-content', false)
  }, [isFocused, isDark])

  useEffect(() => {
    (async () => {
      store.AppStateStore.updateAppSessionCount()
      store.AppBannersStore.fetchAppBanners()
      store.AppStaticConfigStore.fetchAppStaticConfig()
      store.AuthStore.setAutoOpenTrueCallerModal(false)

      trackScreenView('Home')
      branchUnsubscribe.current = await initBranch(navigation, store)

      const iosNotification = await Storage.load('IOS_NOTIFICATION', false)

      if (Device.isAndroid) {
        NativeModules.CTNotification.readOnceAsync((data) => {
          if (data?.data) {
            try {
              const item = JSON.parse(data.data)
              deeplinkNavigate(navigation, item, store)
            } catch (err) {
              Sentry.log(`CTNotification Error - ${JSON.stringify(err)}`)
            }
          }
        })
      }

      if (iosNotification) {
        deeplinkNavigate(navigation, iosNotification, store)
        Storage.remove('IOS_NOTIFICATION', false)
      }

      if (store.AppStateStore.showHowToPlayPokerModal) {
        navigation.navigate('HowToPlayPokerModal', 'AUTO_OPEN')
      }

      setLoaded(true)
    })()

    return () => {
      branchUnsubscribe.current && branchUnsubscribe.current()
    }
  }, [])

  const getAppConfig = async () => {
    setRefreshing(true)
    await store.AppConfigStore.fetchAppConfig()
    await store.AppStaticConfigStore.fetchAppStaticConfig()
    setRefreshing(false)
    getRequiredDetails(false)
  }

  const navigateTo = (data, sectionName = '') => {
    store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Success)
    if (sectionName === 'SIT_AND_GO') {
      trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore, {
        screenName: store.NavigationState.currentRouteName,
      })
    }
    if (sectionName === 'VIDEOS' || sectionName === 'LEARN_VIDEOS') {
      trackEventCleverTap(TRACK_EVENTS.VIDEO_VIEWED, store.AuthStore, {
        VIDEO_NAME: data?.extraParams?.title,
        VIDEO_URL: data?.redirectionParams?.redirectionUrl
      })
    }
    trackCustomEventFirebase(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      bannerName: data.name || '',
      bannerText: data.buttonText || '',
      bannerType: sectionName,
    })
    deeplinkNavigate(navigation, data, store, sectionName)
  }

  const navigateToNotifications = () => {
    AudioPlayer.playClickSound()
    navigation.navigate('UserNotifications')
  }

  const onRetryFailedPayment = () => {
    navigation.navigate('CashierAddCash')
  }

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton
        showBalance
        addChipsButtonStyle={Device.isFree ? styles.AddCashButtonFree : styles.AddCashButton}
        amountTextStyle={Device.isFree ? null : styles.AmountText}
      />
      {Device.isFull && (
        <CustomTouchableOpacity onPress={() => navigateToNotifications()}>
          <IconHeader
            icon="header-notification"
            color={isDark ? colors.palette.white : colors.palette.black}
            size={24}
            style={styles.TableRoundButton}
          />
          {isNewNotificationsAvailable && (
            <CustomSvg.Svg height="8" width="8" style={styles.NotificationDot}>
              <CustomSvg.Circle cx="4" cy="4" r="4" fill={colors.palette.red06} />
            </CustomSvg.Svg>
          )}
        </CustomTouchableOpacity>
      )}
    </View>
  )

  const getCenterComponent = () => {
    if (specialThemeAnthemConfig?.enabled) {
      return <AudioPlayerComponent audio={translate('mediaPlayer.audio')} isMainPlayer={true} />
    } else {
      return <></>
    }
  }

  const updatePromptOnPress = () => {
    navigation.navigate('AppSettingsUpdates')
  }

  const toggleUpdatePrompt = () => {
    setShowUpdatePrompt(!showUpdatePrompt)
  }

  return (
    <View style={[styles.Container, homeConfigTheme.homeContainerStyle]}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          <>
            <ScreenHeader
              rightComponent={getRightComponent()}
              centerComponent={getCenterComponent()}
              avatarImage={avatarImage}
              containerStyle={styles.HeaderContainer}
              showUsername={!specialThemeAnthemConfig?.enabled}
              leftContainerStyle={
                specialThemeAnthemConfig?.enabled ? styles.LeftContainerSmall : styles.LeftContainerLarge
              }
              barStyle={isDark ? 'light-content' : 'dark-content'}
            />
            {!Device.isRelease && Device.isAndroid && (
              <View>
                <ClevertapNativeDisplay />
              </View>
            )}
            <HomeScreen
              isRefreshing={isRefreshing}
              onRefresh={getAppConfig}
              homeConfig={homeConfig}
              recentlyPlayedCashGames={recentlyPlayedCashGames}
              navigateTo={navigateTo}
              isM0M3User={store?.AppStateStore?.isM0M3User}
              isUsernameChangeAllowed={isUsernameChangeAllowed}
              userNickname={userNickname}
              bannerStore={store.AppConfigStore}
              isHomeScreenLoaded={isLoaded}
              showFtdTile={showFtdTile}
              appLanguage={store.AppStateStore.appLanguage}
              isNudgeVisible={showUpdatePrompt}
            />
            {Device.isFull && lastTransaction.paymentStatus?.toLowerCase() === 'failed' ? (
              <Nudge
                title={'Add cash and head to the felts'}
                description={'Top-up your cash balance now!'}
                actionText={'RETRY NOW'}
                onAction={onRetryFailedPayment}
                onClose={store.PaymentStore.clearLastTransaction}
                containerStyle={styles.NudgeContainer}
              />
            ) : null}
            {showUpdatePrompt ? (
              <Nudge
                title={'A new update is available'}
                description={`Check out what's new for you this week`}
                actionText={'VIEW DETAILS'}
                onAction={updatePromptOnPress}
                onClose={toggleUpdatePrompt}
                containerStyle={styles.UpdateNudgeContainer}
                showDismissIcon={false}
              />
            ) : null}
          </>
        }
      </CustomImageBackground>
    </View>
  )
})
