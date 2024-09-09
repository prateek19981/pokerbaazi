import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { JSX, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'
import Share from 'react-native-share'

import { CustomFastText, CustomImage, CustomPressable, CustomTextInput, CustomTouchableOpacity, Icon, Switch, TABS_TYPE } from '@components'
import { deeplinkNavigate, images, Storage, REDIRECTION_TYPE, Device, debugNotificationPermissionGranted } from '@utils'
import { config } from '@config'
import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { CleverTap, config as apiConfig, Logger, UpdateAppIcon } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { AppTheme } from '../../models/app-static-config'
import { makeStyles } from './app-debug.styles'

enum ResetCountType {
  SESSION = 'app-session-count',
  AOF_INFO = 'aof-info-popup-count',
  RABBIT_TAP = 'rabbit-tap-count',
  PF_ET = 'preflop-extra-timer',
  PF_ET_SHEET = 'preflop-extra-timer-sheet',
  SH_INFO = 'super-holdem-info-popup-count',
  OFP_TIP_GT = 'ofp-tip-game-type-count',
  OFP_TIP_RF = 'ofp-tip-re-fantasy-count',
  OFP_TIP_EF = 'ofp-tip-enter-fantasy-count',
  CHIPS_INFO = 'chips-offload-info-popup-count',
  OFP_TIP_AP = 'ofp-tip-automatic-placement-count',
  OFP_TIP_CT = 'ofp-tip-card-tracker',
  OFP_REWARD_VIEW = 'ofp-reward-count',
  WITHDRAW_NOTE_VIEW = 'withdraw-note-view-count',
  STP_INFO_SHEET = 'splash-popup-count',
  EQUITY_OUTS = 'equity-outs-tooltip-count',
}

const ResetCountItems: ResetCountType[] = [
  ResetCountType.SESSION,
  ResetCountType.AOF_INFO,
  ResetCountType.RABBIT_TAP,
  ResetCountType.PF_ET,
  ResetCountType.PF_ET_SHEET,
  ResetCountType.SH_INFO,
  ResetCountType.OFP_TIP_GT,
  ResetCountType.OFP_TIP_EF,
  ResetCountType.OFP_TIP_RF,
  ResetCountType.CHIPS_INFO,
  ResetCountType.OFP_TIP_AP,
  ResetCountType.OFP_TIP_CT,
  ResetCountType.OFP_REWARD_VIEW,
  ResetCountType.WITHDRAW_NOTE_VIEW,
  ResetCountType.EQUITY_OUTS
]

interface MenuItem extends DeeplinkNavigationDataType {
  disabled?: boolean
  key?: ResetCountType | string
  onPress?: FunctionType
  title?: string
  subTitle?: string
  value?: boolean
}

export const AppDebug = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { setDefaultIcon, setNewIcon } = UpdateAppIcon
  const [imageChanged, setImageChanged] = useState(false)
  const [activeTab, setActiveTab] = useState('toggle')
  const [nativeData, setNativeData] = useState<ObjectType | null>(null)

  const appSessionCountRef = useRef(null)

  const { biometricsConfig, ngeSelectedEnvConfig, ngeEnvConfig, gameTableComponentsConfig } = store.AppStaticConfigStore
  const { isM0M3User, appSessionCount, resetNotificationValues } = store.AppStateStore
  const { displaySegments, userConfigSegment } = store.AppConfigStore
  const { showResourceUsageModal, showDebugButton, showDebugInfo, networkLoggingEnabled, logsEnabled, storyBookEnabled, gameTableDebugEnabled, selectedTabsType } = store.DebuggerStore
  const appSessionCountValueRef = useRef(appSessionCount || 0)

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
      ? store?.AppStateStore?.setAppSessionCount(1000, true)
      : store?.AppStateStore?.setAppSessionCount(0, true)
    store?.AppStaticConfigStore?.fetchAppStaticConfig(true, store.AppStateStore.userSessionType)
  }).current

  const onPressWelcomeScreenShow = (): void => {
    store.AuthStore.setTutorialShow(!store.AuthStore.tutorialShow)
  }

  const handleResetAsyncStorage = useRef(async () => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }).current

  const openTutorial = useRef(() => {
    if (store.PokerTables.openTables.length < 1) {
      store.DebuggerStore.setShowDebugModal(false)
      navigation.navigate('TutorialStartScreen')
    } else {
      Alert.alert(translate('tutorial.alreadyJoined'), translate('tutorial.alreadyActiveTable'), [
        { text: translate('commonMessages.continue'), onPress: (): void => { console.log('openTutorial')} }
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
    const logFiles = await Logger.getLogFiles()
    if (logFiles?.length) {
      try {
        const result = await Share.open({
          title: 'Error Logs',
          urls: logFiles.map((file: { path: string }) => (Device.isAndroid ? 'file://' : '') + file.path)
        })
        if (result?.success) {
          store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'Logs shared successfully!' }, { translate: false })
        }
      } catch (error) {
        store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: String(error) }, { translate: false })
      }
    } else {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'No logs to share' }, { translate: false })
    }
  }

  const onDeleteLogsPress = async (): Promise<void> => {
    await Logger.deleteFiles()
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'Logs deleted successfully!' }, { translate: false })
  }

  const onChangeIconPress = async (): Promise<void> => {
    const res: {[key: string]: string} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    } else {
      setImageChanged(!imageChanged)
    }
  }

  const getNativeDisplayData = async (): Promise<void> => {
    const response = await CleverTap.getCTUserSegment() as ObjectType
    store.AppStaticConfigStore.fetchAppStaticConfig(false, response)
    setNativeData(response)
  }

  const changeNgeEnv = (item: { address: string; apiUrl: string; useSSL: boolean; key: string }): void => {
    config.SFS_SERVER.address = item.address
    apiConfig.POKER_NEW_GAME_BASE_URL = item.apiUrl
    config.SFS_SERVER.useSSL = item.useSSL
    store.AppStaticConfigStore.setNgeEnv(item.key)
  }

  const toggleItems = [
    {
      key: 'storybook',
      type: 'toggle',
      title: 'Storybooks',
      onPress: store.DebuggerStore.toggleStorybookEnabled,
      value: storyBookEnabled
    },
    {
      key: 'game-table-debug',
      type: 'toggle',
      title: 'Debug Game Table',
      onPress: store.DebuggerStore.toggleGameTableDebugEnabled,
      value: gameTableDebugEnabled
    },
    {
      key: 'resource-usage',
      type: 'toggle',
      title: 'Resource Usage',
      onPress: store.DebuggerStore.toggleShowResourceUsageModal,
      value: showResourceUsageModal
    },
    {
      key: 'debug-button',
      type: 'toggle',
      title: 'Debug Button',
      onPress: store.DebuggerStore.toggleDebugButton,
      value: showDebugButton
    },
    {
      key: 'debug-info',
      type: 'toggle',
      title: 'Show Debug Info',
      onPress: store.DebuggerStore.toggleDebugInfo,
      value: showDebugInfo
    },
    {
      key: 'app-logs',
      type: 'toggle',
      title: 'App Logs',
      onPress: store.DebuggerStore.toggleLogsEnabled,
      value: logsEnabled
    },
    {
      key: 'network-logs',
      type: 'toggle',
      title: 'Network Logs',
      onPress: store.DebuggerStore.toggleNetworkLogging,
      value: networkLoggingEnabled
    },
    {
      key: ResetCountType.SESSION,
      type: 'toggle',
      title: 'App Session Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.STP_INFO_SHEET,
      type: 'toggle',
      title: 'Splash The Pot Sheet',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.RABBIT_TAP,
      type: 'toggle',
      title: 'Rabbit Tap Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.PF_ET,
      type: 'toggle',
      title: 'Preflop Extra Timer Tooltip',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.PF_ET_SHEET,
      type: 'toggle',
      title: 'Preflop Extra Timer Sheet',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.CHIPS_INFO,
      type: 'toggle',
      title: 'Reset Chips Offload Popup',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_GT,
      type: 'toggle',
      title: 'Reset OFP TIP GameType Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_EF,
      type: 'toggle',
      title: 'Reset OFP TIP EnterFantasy Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_RF,
      type: 'toggle',
      title: 'Reset OFP TIP ReFantasy Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_AP,
      type: 'toggle',
      title: 'Reset OFP TIP AutoPlace Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_TIP_CT,
      type: 'toggle',
      title: 'Reset OFP TIP Card Tracker',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: ResetCountType.OFP_REWARD_VIEW,
      type: 'toggle',
      title: 'Reset OFPReward count',
      onPress: resetOFPViewCount,
      value: false
    },
    {
      key: ResetCountType.WITHDRAW_NOTE_VIEW,
      type: 'toggle',
      title: 'Reset Withdraw Note Count',
      onPress: resetWithdrawViewCount,
      value: isM0M3User
    },

    {
      key: ResetCountType.EQUITY_OUTS,
      type: 'toggle',
      title: 'Reset Outs Tooltip Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'enable-biometrics-on-login',
      type: 'toggle',
      title: 'Enable Biometrics On Login',
      onPress: store.AppStaticConfigStore.toggleBiometrics,
      value: biometricsConfig.enabled
    },
    {
      key: 'force-biometrics-on-login',
      type: 'toggle',
      title: 'Force Biometrics On Login',
      onPress: store.AppStaticConfigStore.toggleForceBiometrics,
      value: biometricsConfig.force
    },
    {
      key: 'show-interactive-tutorial',
      type: 'toggle',
      title: 'Show Tutorial Welcome Screen',
      onPress: onPressWelcomeScreenShow,
      value: store.AuthStore.tutorialShow
    },
    {
      key: 'enable-interactive-tutorial',
      type: 'toggle',
      title: 'Enable Tutorial',
      onPress: store.AppStaticConfigStore.toggleEnableTutorial,
      value: store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial
    },
    {
      key: 'enable-private-games-v2',
      type: 'toggle',
      title: 'Enable NGE Private Tables',
      onPress: store.AppStaticConfigStore.togglePrivateGames,
      value: store.AppStaticConfigStore.privateTableConfig?.ngePrivateGamesEnabled
    },
    {
      key: 'enable-light-theme',
      type: 'toggle',
      title: 'Enable Light Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.LIGHT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.LIGHT
    },
    {
      key: 'enable-dark-theme',
      type: 'toggle',
      title: 'Enable Dark Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.DARK),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DARK
    },
    {
      key: 'enable-system-theme',
      type: 'toggle',
      title: 'Enable System Theme',
      onPress: (): void => store.AppStaticConfigStore.setAppTheme(AppTheme.DEFAULT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DEFAULT
    }
  ]

  const navigationItems = [
    {
      key: 'raise-a-bug',
      type: 'navigation',
      title: 'Raise a Bug Feature',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'RaiseABug' }
    },
    {
      key: 'storybooks',
      type: 'navigation',
      title: 'Storybooks',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'Storybook' }
    },
    {
      key: 'ofc',
      type: 'navigation',
      title: 'OFP',
      redirectionType: REDIRECTION_TYPE.GAMELISTING,
      redirectionParams: { gameType: 'OFC' }
    },
    {
      key: 'poker-rush',
      type: 'navigation',
      title: 'Poker Rush',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'PokerPuzzle' }
    },
    {
      key: 'network-logs',
      type: 'navigation',
      title: 'Network Logs',
      onPress: handleOpenNetworkLogs
    },
    {
      key: 'fantasy-cricket',
      type: 'navigation',
      title: 'Fantasy Cricket',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'FantasyGameView' }
    },
    {
      key: 'poker-school-introduction',
      type: 'navigation',
      title: 'Poker School Introduction',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'PokerSchoolIntro' }
    },
    {
      key: 'interactive-tutorial',
      type: 'navigation',
      title: 'Interactive Tutorial',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      onPress: openTutorial
    },
    {
      key: 'open-floating-player',
      type: 'navigation',
      title: 'Open Floating Player',
      onPress: onOpenVideoPlayerPress
    },
    {
      key: 'dial-pad',
      type: 'navigation',
      title: 'Dial Pad',
      redirectionType: REDIRECTION_TYPE.DIAL_NUMBER,
      redirectionParams: { redirectionUrl: '+919876543210' }
    },
    {
      key: 'share-logs',
      type: 'navigation',
      title: 'Share Logs',
      onPress: onShareLogsPress
    },
    {
      key: 'delete-logs',
      type: 'navigation',
      title: 'Delete Logs',
      onPress: onDeleteLogsPress
    }
  ]

  const segmentItems = useMemo(() => {
    const segmentsItemsData = [{
      key: `${userConfigSegment}`,
      type: 'custom',
      title: `User Segment Key - ${userConfigSegment}`,
      subTitle: '',
      onPress: store.AppConfigStore.fetchAllSegments
    },
    {
      key: `native-data-${nativeData?.segmentKey}`,
      type: 'custom',
      title: `Native Segment: ${nativeData ? JSON.stringify(nativeData) : 'NOT FOUND'} `,
      subTitle: '',
      onPress: getNativeDisplayData
    }]

    displaySegments.forEach((segment: { segmentKey: string; segmentName: string }, index: number) => {
      const segmentKey = segment.segmentKey || ''
      const updatedSegmentKey = segmentKey.includes('v3/') ? segmentKey.replace('v3/', '') : segmentKey
      segmentsItemsData.push({
        key: `${segment.segmentKey}-${index}`,
        type: 'custom',
        title: segment.segmentName,
        subTitle: segment.segmentKey,
        onPress: () => store.AppStaticConfigStore.fetchAppStaticConfig(false, updatedSegmentKey)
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
      key: 'change-app-icon',
      type: 'custom',
      title: 'Change App Icon',
      onPress: onChangeIconPress
    },
    {
      key: 'clear-async-storage',
      type: 'custom',
      title: 'Clear async storage',
      onPress: handleResetAsyncStorage
    },
    {
      key: 'notification permission',
      type: 'custom',
      title: 'Check Notification Permission',
      onPress: handleNotificationPermission
    },
    {
      key: 'reset notification subs',
      type: 'custom',
      title: 'reset notification subs',
      onPress: handleResetNotificationSubs
    }
  ]

  const ngeEnvItems = ngeEnvConfig.ngeEnvList.map((item: { key: string }) => ({
    ...item,
    onPress: changeNgeEnv,
    type: 'toggle',
    value: item.key === ngeSelectedEnvConfig.env
  }))

  const gameTableComponents = useMemo(() => {
    if (!gameTableDebugEnabled) return []
    const items = Object.keys(store.AppStaticConfigStore.gameTableComponentsConfig).map(key => ({
      key,
      type: 'toggle',
      title: key.charAt(0).toUpperCase() + key.replace(/([A-Z])/g, ' $1').slice(1),
      value: store.AppStaticConfigStore.gameTableComponentsConfig[key],
      onPress: (): void => store.AppStaticConfigStore.toggleGameTableComponents(key)
    }))
    items.push({
      key: 'enable-animated-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Animated',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.ANIMATED),
      value: selectedTabsType === TABS_TYPE.ANIMATED
    },
    {
      key: 'enable-animated-ref-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Animated Ref',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.ANIMATED_REF),
      value: selectedTabsType === TABS_TYPE.ANIMATED_REF
    },
    {
      key: 'enable-reanimated-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Reanimated',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.REANIMATED),
      value: selectedTabsType === TABS_TYPE.REANIMATED
    },
    {
      key: 'enable-reanimated-gesture-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Reanimated Gesture',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.REANIMATED_GESTURE),
      value: selectedTabsType === TABS_TYPE.REANIMATED_GESTURE
    },
    {
      key: 'enable-default-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Default Tab View',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.DEFAULT),
      value: selectedTabsType === TABS_TYPE.DEFAULT
    },
    {
      key: 'enable-material-tabs',
      type: 'toggle',
      title: 'Enable Tabs - Material Tab View',
      onPress: () => store.DebuggerStore.setSelectedTabsType(TABS_TYPE.MATERIAL),
      value: selectedTabsType === TABS_TYPE.MATERIAL
    })

    return items
  }, [gameTableComponentsConfig, gameTableDebugEnabled, selectedTabsType])

  const tabs = [
    { key: 'toggle', title: 'Toggle', selected: activeTab === 'toggle' },
    { key: 'navigation', title: 'Navigation', selected: activeTab === 'navigation' },
    { key: 'segment', title: 'Segments', selected: activeTab === 'segment' },
    { key: 'custom', title: 'Custom', selected: activeTab === 'custom' }
  ]

  gameTableDebugEnabled && tabs.push({ key: 'gameTable', title: 'Game Table', selected: activeTab === 'gameTable' })
  Device.isTest && tabs.push({ key: 'qaEnv', title: 'QA Env', selected: activeTab === 'qaEnv' })

  const menuItems = {
    toggle: toggleItems,
    navigation: navigationItems,
    gameTable: gameTableComponents,
    segment: segmentItems,
    custom: customItems,
    ...(Device.isTest && { qaEnv: ngeEnvItems })
  }

  const handleValueChange = (text: string): void => {
    appSessionCountValueRef.current = Number(text)
  }

  const onPressAppSessionCountSave = (): void => {
    store.AppStateStore.setAppSessionCount(Number(appSessionCountValueRef.current), true)
    store.AppStaticConfigStore.fetchAppStaticConfig(true, store.AppStateStore.userSessionType)
  }

  const resetChipsOffloadPopUpCount = (): void => {
    store.AppStateStore.setChipsOffloadInfoPopUpCount(0)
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

  useEffect((): void => {
    if (activeTab === 'segment') {
      getNativeDisplayData()
      store.AppConfigStore.fetchAllSegments()
    }
  }, [activeTab])

  const resetRabbitTapEmoji = (): void => {
    store?.PokerTables?.showRabbitTapEmoji()
  }

  const resetPreflopExtraTimerInfo = (): void => {
    store?.PokerTables?.resetPreflopExtraTimerInfoCount()
  }

  const resetPreflopExtraTimerSheet = (): void => {
    store?.PokerTables?.resetPreflopExtraTimerSheetCount()
  }

  const resetSplashThePotInfoSheet = (): void => {
    store?.PokerTables?.resetSplashThePotInfoSheetCount()
  }

  const ResetContent = ({ type }): JSX.Element => {
    let onPress: FunctionType | null = null
    switch (type) {
      case ResetCountType.PF_ET:
        onPress = resetPreflopExtraTimerInfo
        break
      case ResetCountType.PF_ET_SHEET:
        onPress = resetPreflopExtraTimerSheet
        break
      case ResetCountType.CHIPS_INFO:
        onPress = resetChipsOffloadPopUpCount
        break
      case ResetCountType.RABBIT_TAP:
        onPress = resetRabbitTapEmoji
        break
      case ResetCountType.STP_INFO_SHEET:
        onPress = resetSplashThePotInfoSheet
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
      case ResetCountType.EQUITY_OUTS:
        onPress = store.AppStateStore.resetEquityOutsTooltipCount
        break
      default:
        break
    }
    if (ResetCountItems.includes(type) && onPress) {
      return (
        <View style={styles.AppSessionContainer}>
          <CustomTouchableOpacity onPress={onPress} style={styles.AppSessionSave}>
            <CustomFastText style={styles.AppSessionSaveText}>Reset</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      )
    }

    return (
      <View style={styles.AppSessionContainer}>
        <CustomTextInput
          placeholder={String(appSessionCountValueRef.current)}
          onChangeText={handleValueChange}
          ref={appSessionCountRef}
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
        {menuItems[activeTab]?.map(
          (menuItem: MenuItem) => {
            if (menuItem.disabled) return null
            const isToggle = menuItem.type === 'toggle'
            const isNavigation = menuItem.type === 'navigation'
            return (
              <CustomTouchableOpacity
                key={menuItem.key}
                style={styles.MenuItem}
                onPress={() => {
                  if (menuItem.onPress) {
                    menuItem.onPress(menuItem)
                  } else if (isNavigation) {
                    navigateTo(menuItem)
                  }
                }}
              >
                <CustomImage style={styles.AppVersionLogo} source={images.image_bug} contentFit={'contain'}/>
                <View style={styles.TitleContainer}>
                  {menuItem.title ? <CustomFastText style={styles.MenuItemTitle}>{menuItem.title}</CustomFastText> : null}
                  {menuItem.subTitle ? <CustomFastText style={styles.MenuItemSubTitle}>{menuItem.subTitle}</CustomFastText> : null}
                </View>
                {ResetCountItems.includes(menuItem.key as ResetCountType)
                  ? <ResetContent type={menuItem.key} />
                  : isToggle
                    ? <Switch style={styles.MenuItemSwitch} value={menuItem.value} disabled={true} />
                    : <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
                }
              </CustomTouchableOpacity>
            )
          }
        )}
      </ScrollView>
    </View>
  )
})
