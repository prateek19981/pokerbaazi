/* eslint-disable react-hooks/exhaustive-deps */
import Clipboard from '@react-native-clipboard/clipboard'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, RefObject, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, ScrollView, TextInput, View } from 'react-native'
import Share from 'react-native-share'
import * as FileSystem from 'expo-file-system'

import { CustomFastText, CustomImage, CustomPressable, CustomTextInput, CustomTouchableOpacity, Icon, Switch, TABS_TYPE } from '@components'
import { deeplinkNavigate, images, Storage, REDIRECTION_TYPE, Device, debugNotificationPermissionGranted, PACK_VERSION, BUILD_VERSION, EXPO_RUNTIME } from '@utils'
import { APP_ICONS, SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { CleverTap, Logger } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { AppTheme } from '../../models/app-static-config'
import { DURATION_BLOCKS } from '../poker-tables/poker-table-view/poker-table-view.config.ts'
import { makeStyles } from './app-debug.styles'

enum DebugMenuItem {
  TOGGLE = 'TOGGLE',
  TEXT = 'TEXT',
  CUSTOM = 'CUSTOM',
  NAVIGATION = 'NAVIGATION',
  HEADER = 'HEADER',
  SERVER_STATUS = 'SERVER_STATUS',
}

enum DebugTabsType {
  SETTINGS = 'SETTINGS',
  TOGGLE = 'TOGGLE',
  SEGMENT = 'SEGMENT',
  NAVIGATION = 'NAVIGATION',
  CUSTOM = 'CUSTOM',
  GAME_TABLE = 'GAME_TABLE',
  CASH_ENV = 'CASH_ENV',
  TOURNEY_ENV = 'TOURNEY_ENV'
}

type TabType = {
  key: DebugTabsType
  title: string
  selected: boolean
}

enum ResetCountType {
  NEW_EV_CONFIG = 'new-ev-config',
  NEW_IRIT_CONFIG = 'new-irit-config',
  SESSION = 'app-session-count',
  AOF_INFO = 'aof-info-popup-count',
  RABBIT_TAP = 'rabbit-tap-count',
  PF_ET = 'preflop-extra-timer',
  PF_ET_SHEET = 'preflop-extra-timer-sheet',
  SH_INFO = 'super-holdem-info-popup-count',
  OFP_TIP_GT = 'ofp-tip-game-type-count',
  OFP_TIP_RF = 'ofp-tip-re-fantasy-count',
  OFP_TIP_EF = 'ofp-tip-enter-fantasy-count',
  BOMB_INFO = 'bomb-info-popup-count',
  AIC_INFO = 'aic-info-popup-count',
  CHIPS_INFO = 'chips-offload-info-popup-count',
  OFP_TIP_AP = 'ofp-tip-automatic-placement-count',
  OFP_TIP_CT = 'ofp-tip-card-tracker',
  OFP_REWARD_VIEW = 'ofp-reward-count',
  WITHDRAW_NOTE_VIEW = 'withdraw-note-view-count',
  STP_INFO_SHEET = 'splash-popup-count',
  STP_TWO_SHEET = 'splash-two-popup-count',
  USER_INFO_TOUR_CAREER_CT = 'user-info-tour-career-count',
  SKILL_CARD_TUTORIAL = 'skill-card-tutorial',
  SKILL_CARD_TABLE_TUTORIAL = 'skill-card-table-tutorial',
  SKILL_CARD_FLIP_TIP = 'skill-card-flip-tip',
  RIT_M = 'run-it-multiple-times',
  RIT_PLUS_ONE = 'rit-plus-one',
  EV_CASHOUT = 'ev-cashout',
  FLOP_FLIP_SPEED = 'flop-slip-speed',
  FLOP_DELAY = 'flop-delay',
  FLOP_SPREAD_SPEED = 'flop-spread-speed',
  TURN_FLIP_SPEED = 'turn-slip-speed',
  DESIGN_EMOJI_URI = 'design-emoji-uri',
  DESIGN_THROWABLE_URI = 'design-throwable-uri',
}

const BoardCardsSpeedItems: ResetCountType[] = [
  ResetCountType.FLOP_FLIP_SPEED,
  ResetCountType.FLOP_DELAY,
  ResetCountType.FLOP_SPREAD_SPEED,
  ResetCountType.TURN_FLIP_SPEED
]

const DesignTestingEmojiThrowableUriItems: ResetCountType[] = [
  ResetCountType.DESIGN_EMOJI_URI,
  ResetCountType.DESIGN_THROWABLE_URI
]

const ResetCountItems: ResetCountType[] = [
  ...BoardCardsSpeedItems,
  ...DesignTestingEmojiThrowableUriItems,
  ResetCountType.SESSION,
  ResetCountType.AOF_INFO,
  ResetCountType.RABBIT_TAP,
  ResetCountType.PF_ET,
  ResetCountType.PF_ET_SHEET,
  ResetCountType.SH_INFO,
  ResetCountType.OFP_TIP_GT,
  ResetCountType.OFP_TIP_EF,
  ResetCountType.OFP_TIP_RF,
  ResetCountType.EV_CASHOUT,
  ResetCountType.AIC_INFO,
  ResetCountType.NEW_EV_CONFIG,
  ResetCountType.NEW_IRIT_CONFIG,
  ResetCountType.ML_TIP_SELF_ROW,
  ResetCountType.OFP_TIP_AP,
  ResetCountType.OFP_TIP_CT,
  ResetCountType.OFP_REWARD_VIEW,
  ResetCountType.WITHDRAW_NOTE_VIEW,
  ResetCountType.USER_INFO_TOUR_CAREER_CT,
  ResetCountType.SKILL_CARD_TUTORIAL,
  ResetCountType.SKILL_CARD_TABLE_TUTORIAL,
  ResetCountType.SKILL_CARD_FLIP_TIP
]

interface MenuItem extends DeeplinkNavigationDataType {
  disabled?: boolean
  key?: ResetCountType | string
  onPress?: FunctionType
  header?: string
  title?: string
  subTitle?: string
  value?: boolean | string
  serverUrls?: string[]
}

interface IResetContentProps {
  type?: ResetCountType | string
}

interface ServerStatusProps {
  serverUrls?: string[]
}

export const ServerStatus = observer(({ serverUrls }: ServerStatusProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const addresses = new Set<string>([...(serverUrls || []), ...Object.keys(store.ngeTourCommLobbyConnectors)])

  return Array.from(addresses)?.map((address) => {
    const connected = store.ngeTourCommLobbyConnectors[address]?.isServerConnected
    const loggedIn = store.ngeTourCommLobbyConnectors[address]?.isServerLoggedIn
    const addressInServerUrls = serverUrls?.includes(address)

    return (
      <View key={`ServerStatus-${address}`} style={[styles.StatusItem, !addressInServerUrls ? {} : styles.StatusItemExtra]}>
        <View style={styles.StatusTitleContainer}>
          <CustomFastText style={styles.StatusItemTitle}>{address.replace('-mainlobby-0.alphabetabox.com:443', '')}</CustomFastText>
          <CustomFastText style={styles.StatusItemSubTitle}>{address}</CustomFastText>
        </View>
        <View>
          <CustomFastText style={[styles.StatusText, loggedIn ? styles.Green : connected ? styles.Orange : styles.Red]}>
            {loggedIn ? 'Connected' : connected ? 'Not Logged In' : 'Disconnected'}
          </CustomFastText>
        </View>
      </View>
    )
  })

})

export const AppDebug = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [activeTab, setActiveTab] = useState(DebugTabsType.SETTINGS)
  const [nativeData, setNativeData] = useState<CTUserSegment | null>(null)

  const { biometricsConfig, ngeEnvConfig, gameTableComponentsConfig } = store.AppStaticConfigStore
  const { isM0M3User, appSessionCount, resetNotificationValues, selectedNGECashEnvironment, selectedNGETourneyEnvironment, debugNewTourneyDetailsDesign, flopFlip, flopDelay, flopSpread, turnFlip, designTestEmojiUri, designTestThrowableUri } = store.AppStateStore
  const { displaySegments, userConfigSegment } = store.AppConfigStore
  const {
    showResourceUsageModal,
    showDebugButton,
    showDebugInfo,
    networkLoggingEnabled,
    logsEnabled,
    storyBookEnabled,
    gameTableDebugEnabled,
    selectedTabsType,
    toggleMenuVisible,
    navigationMenuVisible,
    segmentsMenuVisible,
    customMenuVisible,
    cashGameEnvMenuVisible,
    tourneyEnvMenuVisible,
    softUpdateStatus
  } = store.DebuggerStore
  const appSessionCountValueRef = useRef(appSessionCount || 0)

  // START: Temporary for dynamic board card delays and speeds
  const flopFlipRef = useRef<TextInput>(null)
  const flopDelayRef = useRef<TextInput>(null)
  const flopSpreadRef = useRef<TextInput>(null)
  const turnFlipRef = useRef<TextInput>(null)
  const flopFlipValueRef = useRef(flopFlip || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP)
  const flopDelayValueRef = useRef(flopDelay || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY)
  const flopSpreadValueRef = useRef(flopSpread || DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD)
  const turnFlipValueRef = useRef(turnFlip || DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP)
  // END: Temporary for dynamic board card delays and speeds

  // START: Temporary urls for design team emoji and throwable
  const designTestEmojiUriRef = useRef<TextInput>(null)
  const designTestThrowableUriRef = useRef<TextInput>(null)
  const designTestEmojiUriValueRef = useRef<string>(designTestEmojiUri || '')
  const designTestThrowableUriValueRef = useRef<string>(designTestThrowableUri || '')
  // END: Temporary urls for design team emoji and throwable

  const navigateTo = useRef((item: MenuItem) => {
    deeplinkNavigate(item)
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  const handleOpenNetworkLogs = useRef(() => {
    store.DebuggerStore.setShowNetworkLogs(true)
  }).current

  // const handleOpenPokerRush = useRef(() => {
  //   store.DebuggerStore.setShowDebugModal(false)
  //   navigation.navigate('PokerPuzzle')
  // }).current

  const onPressMoM3 = useRef(() => {
    store?.AppStateStore?.isM0M3User
      ? store?.AppStateStore?.setAppSessionCount(1000)
      : store?.AppStateStore?.setAppSessionCount(0)
    store?.AppStaticConfigStore?.fetchAppStaticConfig(true, store.AppStateStore.userSessionType, store.AppStateStore.userSessionType)
  }).current

  const onPressWelcomeScreenShow = (): void => {
    store.AuthStore.setTutorialShow(!store.AuthStore.tutorialShow)
  }

  const handleResetAsyncStorage = useRef(async (): Promise<void> => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }).current

  const openTutorial = useRef((): void => {
    if (store.PokerTables.openTables.length < 1) {
      store.DebuggerStore.setShowDebugModal(false)
      navigation.navigate('TutorialStartScreen')
    } else {
      Alert.alert(translate('tutorial.alreadyJoined'), translate('tutorial.alreadyActiveTable'), [
        { text: translate('commonMessages.continue'), onPress: (): void => { Logger.log('openTutorial') } }
      ])
    }
  }).current

  const resetOFPViewCount = useRef(store.OfcRewardsStore.resetInfoToolTipCount).current

  const resetWithdrawViewCount = useRef(store.WithDrawStore.resetWithdrawLimitsViewCount).current

  const onOpenVideoPlayerPress = (): void => {
    const { learnVideoConfig } = store.AppStaticConfigStore
    if (learnVideoConfig?.videoUrlEn) {
      const width = 200
      const height = Math.round(width / (learnVideoConfig?.videoAspectRatio || 0.46))
      store.AppStateStore.showFloatingVideoPlayer(true, learnVideoConfig?.videoUrlEn, width, height)
    }
  }

  const onShareLogsPress = async (): Promise<void> => {
    const logFiles: any = await Logger.getLogFiles()

    if (logFiles?.length) {
      try {
        // Prepare all files: copy if iOS
        const sharedFilePaths: string[] = await Promise.all(
          logFiles.map(async (filePath: string) => {
            if (Device.isIOS) {
              const fileName = filePath.split('/').pop()
              const targetPath = `${FileSystem.cacheDirectory}${fileName}`
              await FileSystem.copyAsync({ from: filePath, to: targetPath })
              return targetPath
            } else {
              return 'file://' + filePath
            }
          })
        )

        const result = await Share.open({
          title: 'Error Logs',
          urls: sharedFilePaths
        })

        if (result?.success) {
          store.ToasterStore.showSnackbar(
            { status: SnackbarStatus.SUCCESS, error: 'Logs shared successfully!' },
            { translate: false }
          )
        }
      } catch (error) {
        Logger.error('❌ Share failed:', error)
        store.ToasterStore.showSnackbar(
          { status: SnackbarStatus.ERROR, error: String(error) },
          { translate: false }
        )
      }
    } else {
      store.ToasterStore.showSnackbar(
        { status: SnackbarStatus.ERROR, error: 'No logs to share' },
        { translate: false }
      )
    }
  }

  const onDeleteLogsPress = async (): Promise<void> => {
    await Logger.deleteFiles()
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'Logs deleted successfully!' }, { translate: false })
  }

  const onChangeIconPress = async (): Promise<void> => {
    await store.AICStore.changeAppIcon(APP_ICONS.AIC)
  }

  const onDefaultIconPress = async (): Promise<void> => {
    await store.AICStore.changeAppIcon(APP_ICONS.DEFAULT)
  }

  const getNativeDisplayData = async (): Promise<void> => {
    const { cleverTapUserConfigSegment, cleverTapUserBannerSegment } = await CleverTap.getCTUserSegment() as CTUserSegment
    store.AppStaticConfigStore.fetchAppStaticConfig(false, cleverTapUserConfigSegment, cleverTapUserBannerSegment)
    setNativeData({ cleverTapUserConfigSegment, cleverTapUserBannerSegment })
  }

  const changeNgeEnv = (item: { key: string }): void => {
    store.AppStateStore.setSelectedNGECashEnvironment(item.key)
  }

  const changeTourNgeEnv = (item: { key: string }): void => {
    store.AppStateStore.setSelectedNGETourneyEnvironment(item.key)
  }

  const settingItems = [
    {
      key: 'userId',
      type: DebugMenuItem.TEXT,
      title: 'User Id',
      onPress: (): void => Clipboard.setString(String(store.AuthStore.userId)),
      value: String(store.AuthStore.userId)
    },
    {
      key: 'username',
      type: DebugMenuItem.TEXT,
      title: 'User Name',
      onPress: (): void => Clipboard.setString(store.AuthStore.userNickname),
      value: store.AuthStore.userNickname
    },
    {
      key: 'app-version',
      type: DebugMenuItem.TEXT,
      title: 'App Version',
      value: `${PACK_VERSION} (${BUILD_VERSION})`
    },
    {
      key: 'soft-update',
      type: DebugMenuItem.TEXT,
      title: softUpdateStatus,
      onPress: store.DebuggerStore.checkForSoftUpdate
    },
    {
      key: 'toggle',
      type: DebugMenuItem.TOGGLE,
      title: 'Toggle Menu',
      onPress: store.DebuggerStore.toggleToggleMenuVisible,
      value: toggleMenuVisible
    },
    {
      key: 'navigation',
      type: DebugMenuItem.TOGGLE,
      title: 'Navigation Menu',
      onPress: store.DebuggerStore.toggleNavigationMenuVisible,
      value: navigationMenuVisible
    },
    {
      key: 'segments',
      type: DebugMenuItem.TOGGLE,
      title: 'Segments Menu',
      onPress: store.DebuggerStore.toggleSegmentsMenuVisible,
      value: segmentsMenuVisible
    },
    {
      key: 'custom',
      type: DebugMenuItem.TOGGLE,
      title: 'Custom Menu',
      onPress: store.DebuggerStore.toggleCustomMenuVisible,
      value: customMenuVisible
    },
    {
      key: 'cash-game-env',
      type: DebugMenuItem.TOGGLE,
      title: 'Cash Game Env Menu',
      onPress: store.DebuggerStore.toggleCashGameEnvMenuVisible,
      value: cashGameEnvMenuVisible
    },
    {
      key: 'tourney-env',
      type: DebugMenuItem.TOGGLE,
      title: 'Tournament Env Menu',
      onPress: store.DebuggerStore.toggleTourneyEnvMenuVisible,
      value: tourneyEnvMenuVisible
    }
  ]

  const toggleItems = [

    {
      key: 'expo-runtime',
      type: DebugMenuItem.TEXT,
      title: 'Runtime Version',
      value: `${EXPO_RUNTIME}`
    },
    {
      key: 'storybook',
      type: DebugMenuItem.TOGGLE,
      title: 'Storybooks',
      onPress: store.DebuggerStore.toggleStorybookEnabled,
      value: storyBookEnabled
    },
    {
      key: 'game-table-debug',
      type: DebugMenuItem.TOGGLE,
      title: 'Debug Game Table',
      onPress: store.DebuggerStore.toggleGameTableDebugEnabled,
      value: gameTableDebugEnabled
    },
    {
      key: 'resource-usage',
      type: DebugMenuItem.TOGGLE,
      title: 'Resource Usage',
      onPress: store.DebuggerStore.toggleShowResourceUsageModal,
      value: showResourceUsageModal
    },
    {
      key: 'debug-button',
      type: DebugMenuItem.TOGGLE,
      title: 'Debug Button',
      onPress: store.DebuggerStore.toggleDebugButton,
      value: showDebugButton
    },
    {
      key: 'debug-info',
      type: DebugMenuItem.TOGGLE,
      title: 'Show Debug Info',
      onPress: store.DebuggerStore.toggleDebugInfo,
      value: showDebugInfo
    },
    {
      key: 'app-logs',
      type: DebugMenuItem.TOGGLE,
      title: 'App Logs',
      onPress: store.DebuggerStore.toggleLogsEnabled,
      value: logsEnabled
    },
    {
      key: 'network-logs',
      type: DebugMenuItem.TOGGLE,
      title: 'Network Logs',
      onPress: store.DebuggerStore.toggleNetworkLogging,
      value: networkLoggingEnabled
    },
    // START: Temporary urls for design team emoji and throwable
    {
      key: ResetCountType.DESIGN_EMOJI_URI,
      type: DebugMenuItem.TOGGLE,
      title: 'Emoji URL',
      onPress: undefined,
      value: undefined
    },
    {
      key: ResetCountType.DESIGN_THROWABLE_URI,
      type: DebugMenuItem.TOGGLE,
      title: 'Throwable URL',
      onPress: undefined,
      value: undefined
    },
    // END: Temporary urls for design team emoji and throwable
    // START: Temporary for dynamic board card delays and speeds
    {
      key: ResetCountType.FLOP_FLIP_SPEED,
      type: DebugMenuItem.TOGGLE,
      title: 'Flop Flip Speed',
      onPress: undefined,
      value: undefined
    },
    {
      key: ResetCountType.FLOP_DELAY,
      type: DebugMenuItem.TOGGLE,
      title: 'Flop Delay',
      onPress: undefined,
      value: undefined
    },
    {
      key: ResetCountType.FLOP_SPREAD_SPEED,
      type: DebugMenuItem.TOGGLE,
      title: 'Flop Spread Speed',
      onPress: undefined,
      value: undefined
    },
    {
      key: ResetCountType.TURN_FLIP_SPEED,
      type: DebugMenuItem.TOGGLE,
      title: 'Turn Flip',
      onPress: undefined,
      value: undefined
    },
    // END: Temporary for dynamic board card delays and speeds
    {
      key: 'new-tourney-details-design',
      type: DebugMenuItem.TOGGLE,
      title: 'New Tourney Design',
      onPress: store.AppStateStore.toggleDebugNewTourneyDetailsDesign,
      value: debugNewTourneyDetailsDesign
    },
    {
      key: ResetCountType.SESSION,
      type: DebugMenuItem.TOGGLE,
      title: 'App Session Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.NEW_EV_CONFIG,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset New EV Dot',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.NEW_IRIT_CONFIG,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset New I-RIT Dot',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.USER_INFO_TOUR_CAREER_CT,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset Career Tip Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.SKILL_CARD_TUTORIAL,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset Skill Card Table Tutorial',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.SKILL_CARD_TABLE_TUTORIAL,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset Skill Card Tutorial',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.SKILL_CARD_FLIP_TIP,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset Skill Card Flip Tip',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.RABBIT_TAP,
      type: DebugMenuItem.TOGGLE,
      title: 'Rabbit Tap Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.PF_ET,
      type: DebugMenuItem.TOGGLE,
      title: 'Preflop Extra Timer Tooltip',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.EV_CASHOUT,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset EV Cashout Popup',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.AIC_INFO,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset AIC Popup',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_GT,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFP TIP GameType Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_EF,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFP TIP EnterFantasy Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_RF,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFP TIP ReFantasy Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_AP,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFP TIP AutoPlace Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_CT,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFP TIP Card Tracker',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_REWARD_VIEW,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset OFPReward count',
      onPress: resetOFPViewCount,
      value: false
    },
    {
      key: ResetCountType.WITHDRAW_NOTE_VIEW,
      type: DebugMenuItem.TOGGLE,
      title: 'Reset Withdraw Note Count',
      onPress: resetWithdrawViewCount,
      value: isM0M3User
    },
    {
      key: 'enable-biometrics-on-login',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Biometrics On Login',
      onPress: store.AppStaticConfigStore.toggleBiometrics,
      value: biometricsConfig.enabled
    },
    {
      key: 'force-biometrics-on-login',
      type: DebugMenuItem.TOGGLE,
      title: 'Force Biometrics On Login',
      onPress: store.AppStaticConfigStore.toggleForceBiometrics,
      value: biometricsConfig.force
    },
    {
      key: 'show-interactive-tutorial',
      type: DebugMenuItem.TOGGLE,
      title: 'Show Tutorial Welcome Screen',
      onPress: onPressWelcomeScreenShow,
      value: store.AuthStore.tutorialShow
    },
    {
      key: 'enable-interactive-tutorial',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tutorial',
      onPress: store.AppStaticConfigStore.toggleEnableTutorial,
      value: store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial
    },
    {
      key: 'enable-private-games-v2',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable NGE Private Tables',
      onPress: store.AppStaticConfigStore.togglePrivateGames,
      value: store.AppStaticConfigStore.privateTableConfig?.ngePrivateGamesEnabled
    },
    {
      key: 'enable-light-theme',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Light Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.LIGHT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.LIGHT
    },
    {
      key: 'enable-dark-theme',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Dark Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.DARK),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DARK
    },
    {
      key: 'enable-system-theme',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable System Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.DEFAULT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DEFAULT
    }
  ]

  const navigationItems = [
    {
      key: 'raise-a-bug',
      type: DebugMenuItem.NAVIGATION,
      title: 'Raise a Bug Feature',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'RaiseABug' }
    }, {
      key: 'storybooks',
      type: DebugMenuItem.NAVIGATION,
      title: 'Storybooks',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'Storybook' }
    }, {
      key: 'ofc',
      type: DebugMenuItem.NAVIGATION,
      title: 'OFP',
      redirectionType: REDIRECTION_TYPE.GAMELISTING,
      redirectionParams: { gameType: 'OFC' }
    }, {
      key: 'poker-rush',
      type: DebugMenuItem.NAVIGATION,
      title: 'Poker Rush',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'PokerPuzzle' }
    }, {
      key: 'network-logs',
      type: DebugMenuItem.NAVIGATION,
      title: 'Network Logs',
      onPress: handleOpenNetworkLogs
    }, {
      key: 'fantasy-cricket',
      type: DebugMenuItem.NAVIGATION,
      title: 'Fantasy Cricket',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'FantasyGameView' }
    }, {
      key: 'poker-school-introduction',
      type: DebugMenuItem.NAVIGATION,
      title: 'Poker School Introduction',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'PokerSchoolIntro' }
    }, {
      key: 'interactive-tutorial',
      type: DebugMenuItem.NAVIGATION,
      title: 'Interactive Tutorial',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      onPress: openTutorial
    }, {
      key: 'open-floating-player',
      type: DebugMenuItem.NAVIGATION,
      title: 'Open Floating Player',
      onPress: onOpenVideoPlayerPress
    }, {
      key: 'dial-pad',
      type: DebugMenuItem.NAVIGATION,
      title: 'Dial Pad',
      redirectionType: REDIRECTION_TYPE.DIAL_NUMBER,
      redirectionParams: { redirectionUrl: '+919876543210' }
    }, {
      key: 'share-logs',
      type: DebugMenuItem.NAVIGATION,
      title: 'Share Logs',
      onPress: onShareLogsPress
    }, {
      key: 'delete-logs',
      type: DebugMenuItem.NAVIGATION,
      title: 'Delete Logs',
      onPress: onDeleteLogsPress
    }
  ]

  const segmentItems = useMemo(() => {
    const segmentsItemsData = [{
      key: `${userConfigSegment}`,
      type: DebugMenuItem.CUSTOM,
      title: `User Segment Key - ${userConfigSegment}`,
      subTitle: '',
      onPress: store.AppConfigStore.fetchAllSegments
    }, {
      key: 'ct-segment-data',
      type: DebugMenuItem.CUSTOM,
      title: 'Native Segment',
      subTitle: `${nativeData ? Object.keys(nativeData).map(key => `• ${key}\n\t - ${nativeData[key]}`).join('\n') : 'NOT FOUND'}`,
      onPress: getNativeDisplayData
    }]

    displaySegments.forEach((segment: { segmentKey: string; segmentName: string }, index: number) => {
      const segmentKey = segment.segmentKey || ''
      const updatedSegmentKey = segmentKey.includes('v3/') ? segmentKey.replace('v3/', '') : segmentKey
      segmentsItemsData.push({
        key: `${segment.segmentKey}-${index}`,
        type: DebugMenuItem.CUSTOM,
        title: segment.segmentName,
        subTitle: segment.segmentKey,
        onPress: () => store.AppStaticConfigStore.fetchAppStaticConfig(false, updatedSegmentKey, updatedSegmentKey)
      })
    })
    return segmentsItemsData
  }, [displaySegments, userConfigSegment, nativeData])

  const handleNotificationPermission = (): void => {
    debugNotificationPermissionGranted()
  }

  const handleResetNotificationSubs = (): void => {
    resetNotificationValues()
  }
  const customItems = [
    {
      key: 'default-app-icon',
      type: DebugMenuItem.CUSTOM,
      title: 'Default Icon',
      onPress: onDefaultIconPress
    },
    {
      key: 'change-app-icon',
      type: DebugMenuItem.CUSTOM,
      title: 'Change App Icon To AIC',
      onPress: onChangeIconPress
    }, {
      key: 'clear-async-storage',
      type: DebugMenuItem.CUSTOM,
      title: 'Clear async storage',
      onPress: handleResetAsyncStorage
    }, {
      key: 'notification permission',
      type: DebugMenuItem.CUSTOM,
      title: 'Check Notification Permission',
      onPress: handleNotificationPermission
    }, {
      key: 'reset notification subs',
      type: DebugMenuItem.CUSTOM,
      title: 'reset notification subs',
      onPress: handleResetNotificationSubs
    }
  ]

  const cashGameEnvItems = useMemo(() => {
    const result: object[] = []

    ngeEnvConfig.ngeEnvList.forEach((item: { key: string }) => {
      result.push({
        ...item,
        onPress: changeNgeEnv,
        type: DebugMenuItem.TOGGLE,
        value: item.key === selectedNGECashEnvironment
      })
    })

    return result
  }, [ngeEnvConfig, selectedNGECashEnvironment, selectedNGETourneyEnvironment])

  const tournamentEnvItems = useMemo(() => {
    const result: object[] = []
    const tournamentConfig = ngeEnvConfig.ngeTourEnvList

    let selectedServerUrls: string[] = []
    if (tournamentConfig?.length) {
      tournamentConfig.forEach((item: { key: string; serverUrls: string[] }) => {
        result.push({
          ...item,
          onPress: changeTourNgeEnv,
          type: DebugMenuItem.TOGGLE,
          value: item.key === selectedNGETourneyEnvironment
        })
        if (item.key === selectedNGETourneyEnvironment) {
          selectedServerUrls = item.serverUrls
        }
      })
    }

    result.push({ key: 'tour-header', type: DebugMenuItem.HEADER, header: 'Tournament Env Status' })
    result.push({ key: 'tour-server-status', type: DebugMenuItem.SERVER_STATUS, serverUrls: selectedServerUrls })

    return result
  }, [ngeEnvConfig, selectedNGECashEnvironment, selectedNGETourneyEnvironment])

  const gameTableComponents = useMemo(() => {
    if (!gameTableDebugEnabled) return []
    const items = Object.keys(store.AppStaticConfigStore.gameTableComponentsConfig).map(key => ({
      key,
      type: DebugMenuItem.TOGGLE,
      title: key.charAt(0).toUpperCase() + key.replace(/([A-Z])/g, ' $1').slice(1),
      value: store.AppStaticConfigStore.gameTableComponentsConfig[key],
      onPress: (): void => store.AppStaticConfigStore.toggleGameTableComponents(key)
    }))
    items.push({
      key: 'enable-animated-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Animated',
      onPress: (): void => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.ANIMATED),
      value: selectedTabsType === TABS_TYPE.ANIMATED
    }, {
      key: 'enable-animated-ref-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Animated Ref',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.ANIMATED_REF),
      value: selectedTabsType === TABS_TYPE.ANIMATED_REF
    }, {
      key: 'enable-reanimated-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Reanimated',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.REANIMATED),
      value: selectedTabsType === TABS_TYPE.REANIMATED
    }, {
      key: 'enable-reanimated-gesture-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Reanimated Gesture',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.REANIMATED_GESTURE),
      value: selectedTabsType === TABS_TYPE.REANIMATED_GESTURE
    }, {
      key: 'enable-default-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Default Tab View',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.DEFAULT),
      value: selectedTabsType === TABS_TYPE.DEFAULT
    }, {
      key: 'enable-material-tabs',
      type: DebugMenuItem.TOGGLE,
      title: 'Enable Tabs - Material Tab View',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.MATERIAL),
      value: selectedTabsType === TABS_TYPE.MATERIAL
    })

    return items
  }, [gameTableComponentsConfig, gameTableDebugEnabled, selectedTabsType])

  const tabs: TabType[] = [
    { key: DebugTabsType.SETTINGS, title: 'Settings', selected: activeTab === DebugTabsType.SETTINGS }
  ]
  toggleMenuVisible && tabs.push({ key: DebugTabsType.TOGGLE, title: 'Toggle', selected: activeTab === DebugTabsType.TOGGLE })
  navigationMenuVisible && tabs.push({ key: DebugTabsType.NAVIGATION, title: 'Navigation', selected: activeTab === DebugTabsType.NAVIGATION })
  segmentsMenuVisible && tabs.push({ key: DebugTabsType.SEGMENT, title: 'Segments', selected: activeTab === DebugTabsType.SEGMENT })
  customMenuVisible && tabs.push({ key: DebugTabsType.CUSTOM, title: 'Custom', selected: activeTab === DebugTabsType.CUSTOM })
  gameTableDebugEnabled && tabs.push({ key: DebugTabsType.GAME_TABLE, title: 'Game Table', selected: activeTab === DebugTabsType.GAME_TABLE })
  cashGameEnvMenuVisible && tabs.push({ key: DebugTabsType.CASH_ENV, title: 'Cash Env', selected: activeTab === DebugTabsType.CASH_ENV })
  tourneyEnvMenuVisible && tabs.push({ key: DebugTabsType.TOURNEY_ENV, title: 'Tourney Env', selected: activeTab === DebugTabsType.TOURNEY_ENV })

  const menuItems = {
    [DebugTabsType.SETTINGS]: settingItems,
    [DebugTabsType.TOGGLE]: toggleItems,
    [DebugTabsType.NAVIGATION]: navigationItems,
    [DebugTabsType.SEGMENT]: segmentItems,
    [DebugTabsType.CUSTOM]: customItems,
    [DebugTabsType.GAME_TABLE]: gameTableComponents,
    [DebugTabsType.CASH_ENV]: cashGameEnvItems,
    [DebugTabsType.TOURNEY_ENV]: tournamentEnvItems
  }

  const handleValueChange = (text: string): void => {
    appSessionCountValueRef.current = Number(text)
  }

  // START: Temporary for dynamic board card delays and speeds
  const handleFlopFlipChange = (text: string): void => {
    flopFlipValueRef.current = Number(text)
  }

  const handleFlopDelayChange = (text: string): void => {
    flopDelayValueRef.current = Number(text)
  }

  const handleFlopSpreadChange = (text: string): void => {
    flopSpreadValueRef.current = Number(text)
  }

  const handleTurnFlipChange = (text: string): void => {
    turnFlipValueRef.current = Number(text)
  }
  // END: Temporary for dynamic board card delays and speeds

  // START: Temporary urls for design team emoji and throwable
  const handleDesignTestEmojiUriChange = (text: string): void => {
    designTestEmojiUriValueRef.current = String(text)
  }

  const handleDesignTestThrowableUriChange = (text: string): void => {
    designTestThrowableUriValueRef.current = String(text)
  }
  // END: Temporary urls for design team emoji and throwable

  const onPressAppSessionCountSave = (): void => {
    store.AppStateStore.setAppSessionCount(Number(appSessionCountValueRef.current))
    store.AppStaticConfigStore.fetchAppStaticConfig(true, store.AppStateStore.userSessionType, store.AppStateStore.userSessionType)
  }

  const resetAicPopUpCount = (): void => {
    store.AppStateStore.setAicInfoPopUpCount(0)
  }

  const resetNewEvConfig = (): void => {
    store.AppStateStore.setShowNewEvConfig(true)
  }

  const resetNewIRitConfig = (): void => {
    store.AppStateStore.setShowNewIRitConfig(true)
  }

  const resetEvCashoutSheet = (): void => {
    store.AppStateStore.setEVCashoutInfoPopupCount(0)
  }

  const resetOFCTipGameTypeCount = (): void => {
    store.AppStateStore.setOFCTipGameTypeCount(0)
  }

  const resetOFCTipReFantasyCount = (): void => {
    store.AppStateStore.setOFCTipReFantasyCount(0)
  }

  const resetOFCTipEnterFantasyCount = (): void => {
    store.AppStateStore.setOFCTipEnterFantasyCount(0)
  }

  const resetOFCTipAutomaticPlacementCount = (): void => {
    store.AppStateStore.setOFCTipAutomaticPlacementCount(0)
  }

  const resetOFCTipCardTrackerMessage = (): void => {
    store.AppStateStore.setIsOFPCardTrackerTipVisible(true)
  }

  // START: Temporary for dynamic board card delays and speeds
  const onPressFlopFlipSave = (): void => {
    store.AppStateStore.setFlopFlip(Number(flopFlipValueRef.current))
  }

  const onPressFlopFlipReset = (): void => {
    flopFlipValueRef.current = DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP
    store.AppStateStore.setFlopFlip(DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP)
    flopFlipRef.current?.setNativeProps({ text: `${DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_FLIP}` })
  }

  const onPressFlopDelaySave = (): void => {
    store.AppStateStore.setFlopDelay(Number(flopDelayValueRef.current))
  }

  const onPressFlopDelayReset = (): void => {
    flopDelayValueRef.current = DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY
    store.AppStateStore.setFlopDelay(DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY)
    flopDelayRef.current?.setNativeProps({ text: `${DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD_DELAY}` })
  }

  const onPressFlopSpreadSave = (): void => {
    store.AppStateStore.setFlopSpread(Number(flopSpreadValueRef.current))
  }

  const onPressFlopSpreadReset = (): void => {
    flopSpreadValueRef.current = DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD
    store.AppStateStore.setFlopSpread(DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD)
    flopSpreadRef.current?.setNativeProps({ text: `${DURATION_BLOCKS.OPEN_CARDS_NEW_FLOP_SPREAD}` })
  }

  const onPressTurnFlipSave = (): void => {
    store.AppStateStore.setTurnFlip(Number(turnFlipValueRef.current))
  }

  const onPressTurnFlipReset = (): void => {
    turnFlipValueRef.current = DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP
    store.AppStateStore.setTurnFlip(DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP)
    turnFlipRef.current?.setNativeProps({ text: `${DURATION_BLOCKS.OPEN_CARDS_NEW_TURN_FLIP}` })
  }
  // END: Temporary for dynamic board card delays and speeds

  // START: Temporary urls for design team emoji and throwable
  const onPressDesignTestEmojiUriSave = (): void => {
    const newUri = String(designTestEmojiUriValueRef.current || '')
    store.AppStateStore.setDesignTestEmojiUri(newUri)
    Alert.alert('New Emoji URL', newUri)
  }

  const onPressDesignTestEmojiUriReset = (): void => {
    designTestEmojiUriValueRef.current = ''
    store.AppStateStore.setDesignTestEmojiUri('')
    designTestEmojiUriRef.current?.setNativeProps({ text: '' })
  }

  const onPressDesignTestThrowableUriSave = (): void => {
    const newUri = String(designTestThrowableUriValueRef.current || '')
    store.AppStateStore.setDesignTestThrowableUri(newUri)
    Alert.alert('New Throwable URL', newUri)
  }

  const onPressDesignTestThrowableUriReset = (): void => {
    designTestThrowableUriValueRef.current = ''
    store.AppStateStore.setDesignTestThrowableUri('')
    designTestThrowableUriRef.current?.setNativeProps({ text: '' })
  }
  // END: Temporary urls for design team emoji and throwable

  useEffect((): void => {
    if (activeTab === DebugTabsType.SEGMENT) {
      getNativeDisplayData()
      store.AppConfigStore.fetchAllSegments()
    }
  }, [activeTab])

  const resetRabbitTapEmoji = (): void => {
    store?.PokerTables?.showRabbitTapEmoji()
  }

  const ResetContent: FC<IResetContentProps> = (props) => {
    let onPress: FunctionType | null = null
    switch (props.type) {
      case ResetCountType.EV_CASHOUT:
        onPress = resetEvCashoutSheet
        break
      case ResetCountType.AIC_INFO:
        onPress = resetAicPopUpCount
        break
      case ResetCountType.NEW_EV_CONFIG:
        onPress = resetNewEvConfig
        break
      case ResetCountType.NEW_IRIT_CONFIG:
        onPress = resetNewIRitConfig
        break
      case ResetCountType.RABBIT_TAP:
        onPress = resetRabbitTapEmoji
        break
      case ResetCountType.OFP_TIP_RF:
        onPress = resetOFCTipReFantasyCount
        break
      case ResetCountType.OFP_TIP_EF:
        onPress = resetOFCTipEnterFantasyCount
        break
      case ResetCountType.OFP_TIP_GT:
        onPress = resetOFCTipGameTypeCount
        break
      case ResetCountType.OFP_TIP_AP:
        onPress = resetOFCTipAutomaticPlacementCount
        break
      case ResetCountType.OFP_TIP_CT:
        onPress = resetOFCTipCardTrackerMessage
        break
      case ResetCountType.OFP_REWARD_VIEW:
        onPress = resetOFPViewCount
        break
      case ResetCountType.WITHDRAW_NOTE_VIEW:
        onPress = resetWithdrawViewCount
        break
      case ResetCountType.USER_INFO_TOUR_CAREER_CT:
        onPress = (): void => store.AppStateStore.updateUserInfoPopupTournamentCareerTip(true)
        break
      case ResetCountType.SKILL_CARD_TUTORIAL:
        onPress = (): void => store.AppStateStore.setShowSkillCardTutorial(true)
        break
      case ResetCountType.SKILL_CARD_TABLE_TUTORIAL:
        onPress = (): void => store.AppStateStore.setShowSkillCardTableTutorial(true)
        break
      case ResetCountType.SKILL_CARD_FLIP_TIP:
        onPress = (): void => store.AppStateStore.resetSkillCardFlipTipCount()
        break
      default:
        break
    }
    if (props.type && ResetCountItems.includes(props.type as ResetCountType) && onPress) {
      return (
        <View style={styles.AppSessionContainer}>
          <CustomTouchableOpacity onPress={onPress} style={styles.AppSessionSave}>
            <CustomFastText style={styles.AppSessionSaveText}>Reset</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      )
    } else if (BoardCardsSpeedItems.includes(props.type as ResetCountType)) {
      // START: Temporary for dynamic board card delays and speeds
      let placeholder: string = ''
      let onChangeText: ((text: string) => void) | undefined = undefined
      let onPressSave: (() => void) | undefined = undefined
      let onPressReset: (() => void) | undefined = undefined
      let flopTextInputRef: (RefObject<TextInput>) | null = null
      switch (props.type as ResetCountType) {
        case ResetCountType.FLOP_FLIP_SPEED:
          placeholder = String(flopFlipValueRef.current)
          onChangeText = handleFlopFlipChange
          onPressSave = onPressFlopFlipSave
          onPressReset = onPressFlopFlipReset
          flopTextInputRef = flopFlipRef
          break
        case ResetCountType.FLOP_DELAY:
          placeholder = String(flopDelayValueRef.current)
          onChangeText = handleFlopDelayChange
          onPressSave = onPressFlopDelaySave
          onPressReset = onPressFlopDelayReset
          flopTextInputRef = flopDelayRef
          break
        case ResetCountType.FLOP_SPREAD_SPEED:
          placeholder = String(flopSpreadValueRef.current)
          onChangeText = handleFlopSpreadChange
          onPressSave = onPressFlopSpreadSave
          onPressReset = onPressFlopSpreadReset
          flopTextInputRef = flopSpreadRef
          break
        case ResetCountType.TURN_FLIP_SPEED:
          placeholder = String(turnFlipValueRef.current)
          onChangeText = handleTurnFlipChange
          onPressSave = onPressTurnFlipSave
          onPressReset = onPressTurnFlipReset
          flopTextInputRef = turnFlipRef
          break
      }
      return (
        <View style={styles.AppSessionContainer}>
          <CustomTextInput
            ref={flopTextInputRef}
            placeholder={placeholder}
            onChangeText={onChangeText}
            style={styles.FlopSpeedInput}
            keyboardType={'number-pad'}
            maxLength={4}
            placeholderTextColor={colors.inverseBlackWhiteColor}
          />
          <CustomPressable onPress={onPressSave} style={styles.FlopSave}>
            <CustomFastText style={styles.FlopSaveResetText}>Save</CustomFastText>
          </CustomPressable>
          <CustomPressable onPress={onPressReset} style={[styles.FlopSave, styles.FlopReset]}>
            <CustomFastText style={styles.FlopSaveResetText}>Reset</CustomFastText>
          </CustomPressable>
        </View>
      )
      // END: Temporary for dynamic board card delays and speeds
    } else if (DesignTestingEmojiThrowableUriItems.includes(props.type as ResetCountType)) {
      // START: Temporary urls for design team emoji and throwable
      let placeholder: string = ''
      let onChangeText: ((text: string) => void) | undefined = undefined
      let onPressSave: (() => void) | undefined = undefined
      let onPressReset: (() => void) | undefined = undefined
      let textInputRef: (RefObject<TextInput>) | null = null
      switch (props.type as ResetCountType) {
        case ResetCountType.DESIGN_EMOJI_URI:
          placeholder = String(designTestEmojiUriValueRef.current)
          onChangeText = handleDesignTestEmojiUriChange
          onPressSave = onPressDesignTestEmojiUriSave
          onPressReset = onPressDesignTestEmojiUriReset
          textInputRef = designTestEmojiUriRef
          break
        case ResetCountType.DESIGN_THROWABLE_URI:
          placeholder = String(designTestThrowableUriValueRef.current)
          onChangeText = handleDesignTestThrowableUriChange
          onPressSave = onPressDesignTestThrowableUriSave
          onPressReset = onPressDesignTestThrowableUriReset
          textInputRef = designTestThrowableUriRef
          break
      }
      return (
        <View style={styles.AppSessionContainer}>
          <CustomTextInput
            ref={textInputRef}
            placeholder={placeholder}
            onChangeText={onChangeText}
            style={styles.FlopSpeedInput}
            keyboardType={'default'}
            maxLength={200}
            placeholderTextColor={colors.inverseBlackWhiteColor}
          />
          <CustomPressable onPress={onPressSave} style={styles.FlopSave}>
            <CustomFastText style={styles.FlopSaveResetText}>Save</CustomFastText>
          </CustomPressable>
          <CustomPressable onPress={onPressReset} style={[styles.FlopSave, styles.FlopReset]}>
            <CustomFastText style={styles.FlopSaveResetText}>Reset</CustomFastText>
          </CustomPressable>
        </View>
      )
      // END: Temporary urls for design team emoji and throwable
    }

    return (
      <View style={styles.AppSessionContainer}>
        <CustomTextInput
          placeholder={String(appSessionCountValueRef.current)}
          onChangeText={handleValueChange}
          style={styles.MenuItemInput}
          keyboardType={'number-pad'}
          maxLength={4}
          placeholderTextColor={colors.inverseBlackWhiteColor}
        />
        <CustomPressable onPress={onPressAppSessionCountSave} style={styles.AppSessionSave}>
          <CustomFastText style={styles.AppSessionSaveText}>Save</CustomFastText>
        </CustomPressable>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      <View style={styles.TabsContainer}>
        {tabs.map((tab) => {
          if (!tab.key) return null
          return (
            <CustomTouchableOpacity
              key={tab.key}
              style={tab.selected ? styles.SelectedTabContainer : styles.TabContainer}
              onPress={() => setActiveTab(tab.key)}
            >
              <CustomFastText style={styles.TabLabel}>{tab.title}</CustomFastText>
            </CustomTouchableOpacity>
          )
        })}
      </View>
      <ScrollView contentContainerStyle={styles.SubContainer} showsVerticalScrollIndicator={false}>
        {menuItems[activeTab]?.map((menuItem: MenuItem): JSX.Element | null => {
          const isHeader = menuItem.type === DebugMenuItem.HEADER
          if (menuItem.disabled) return null
          const isToggle = menuItem.type === DebugMenuItem.TOGGLE
          const isNavigation = menuItem.type === DebugMenuItem.NAVIGATION
          const isValue = menuItem.type === DebugMenuItem.TEXT

          if (menuItem.type === DebugMenuItem.SERVER_STATUS) {
            return <ServerStatus serverUrls={menuItem.serverUrls} key={menuItem.key} />
          }

          return (
            <CustomTouchableOpacity
              key={menuItem.key}
              style={styles.MenuItem}
              disabled={isHeader}
              onPress={() => {
                if (menuItem.onPress) {
                  menuItem.onPress(menuItem)
                } else if (isNavigation) {
                  navigateTo(menuItem)
                }
              }}
            >
              {!isHeader
                ? (
                  <CustomImage style={styles.AppVersionLogo} source={images.image_bug} contentFit={'contain'} />
                )
                : (
                  <View style={styles.MenuItemHeaderContainer}>
                    <CustomFastText style={styles.MenuItemHeader}>{menuItem.header}</CustomFastText>
                  </View>
                )}
              <View style={styles.TitleContainer}>
                {menuItem.title ? <CustomFastText style={styles.MenuItemTitle}>{menuItem.title}</CustomFastText> : null}
                {menuItem.subTitle ? <CustomFastText style={styles.MenuItemSubTitle}>{menuItem.subTitle}</CustomFastText> : null}
              </View>
              {!isHeader
                ? (
                  ResetCountItems.includes(menuItem.key as ResetCountType) ?
                    <ResetContent type={menuItem.key} />
                    : isToggle ?
                      <Switch style={styles.MenuItemSwitch} value={!!menuItem.value} disabled={true} />
                      : isValue
                        ? <CustomFastText style={styles.MenuItemValue}>{menuItem.value}</CustomFastText>
                        : <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
                )
                : null}
            </CustomTouchableOpacity>
          )
        }
        )}
      </ScrollView>
    </View>
  )
})
