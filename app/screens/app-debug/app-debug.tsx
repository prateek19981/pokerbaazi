import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'
import Share from 'react-native-share'

import { CustomImage, CustomPressable, CustomText, CustomTextInput, CustomTouchableOpacity, Icon, Switch, TABS_TYPE } from '@components'
import { deeplinkNavigate, images, Storage, REDIRECTION_TYPE, Device, debugNotificationPermissionGranted } from '@utils'
import { config } from '@config'
import { SnackbarStatus } from '@constants'
import { useStores } from '@models'
import { CleverTap, config as apiConfig, Logger, UpdateAppIcon } from '@services'
import { useTheme } from '@theme'
import { translate } from '@translate'

import { AppTheme } from '../../models/app-static-config'
import { makeStyles } from './app-debug.styles'

interface MenuItem extends DeeplinkNavigationDataType {
  disabled?: boolean
  key?: string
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
  const [nativeData, setNativeData] = useState(null)

  const appSessionCountRef = useRef(null)
  const flopFlipRef = useRef(null)
  const flopDelayRef = useRef(null)
  const flopSpreadRef = useRef(null)
  const turnFlipRef = useRef(null)

  const { biometricsConfig, ngeSelectedEnvConfig, ngeEnvConfig, gameTableComponentsConfig } = store.AppStaticConfigStore
  const { isM0M3User, appSessionCount, resetNotificationValues, flopFlip, flopDelay, flopSpread, turnFlip } = store.AppStateStore
  const { displaySegments, userCurrentSegment } = store.AppConfigStore
  const { showResourceUsageModal, showDebugButton, showDebugInfo, networkLoggingEnabled, logsEnabled, storyBookEnabled, gameTableDebugEnabled, selectedTabsType } = store.DebuggerStore
  const appSessionCountValueRef = useRef(appSessionCount || 0)
  const flopFlipValueRef = useRef(flopFlip || 0)
  const flopDelayValueRef = useRef(flopDelay || 0)
  const flopSpreadValueRef = useRef(flopSpread || 0)
  const turnFlipValueRef = useRef(turnFlip || 0)

  const navigateTo = useRef((item: MenuItem) => {
    deeplinkNavigate(navigation, item, store)
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  const handleOpenNetworkLogs = useRef(() => {
    store.DebuggerStore.setShowNetworkLogs(true)
  }).current

  const handleOpenPokerRush = useRef(() => {
    store.DebuggerStore.setShowDebugModal(false)
    navigation.navigate('PokerPuzzle')
  }).current

  const onPressMoM3 = useRef(() => {
    store?.AppStateStore?.isM0M3User
      ? store?.AppStateStore?.setAppSessionCount(1000)
      : store?.AppStateStore?.setAppSessionCount(0)
    store?.AppStaticConfigStore?.fetchAppStaticConfig(true, store.AppStateStore.userSessionType)
  }).current

  const onPressWelcomeScreenShow = () => {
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
      Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
        { text: translate(`commonMessages.continue`), onPress: () => {} },
      ])
    }
  }).current

  const onOpenVideoPlayerPress = () => {
    const { learnVideoConfig } = store.AppStaticConfigStore
    if (learnVideoConfig?.videoUrlEn) {
      const width = 200
      const height = Math.round(width / (learnVideoConfig?.videoAspectRatio || 0.46))
      store.AppStateStore.showFloatingVideoPlayer(true, learnVideoConfig?.videoUrlEn, width, height)
    }
  }

  const onShareLogsPress = async () => {
    const logFiles = await Logger.getLogFiles()
    if (logFiles?.length) {
      try {
        const result = await Share.open({
          title: 'Error Logs',
          urls: logFiles.map((file: { path: string }) => (Device.isAndroid ? 'file://' : '') + file.path),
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

  const onDeleteLogsPress = async () => {
    await Logger.deleteFiles()
    store.ToasterStore.showSnackbar({ status: SnackbarStatus.SUCCESS, error: 'Logs deleted successfully!' }, { translate: false })
  }

  const onChangeIconPress = async () => {
    const res: {[key: string]: string} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      return store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    }
    return setImageChanged(!imageChanged)
  }

  const getNativeDisplayData = async () => {
    const response = await CleverTap.getCTUserSegment()
    store.AppStaticConfigStore.fetchAppStaticConfig(false, response)
    setNativeData(response)
  }

  const changeNgeEnv = (item: { address: string; apiUrl: string; useSSL: boolean; key: string }) => {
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
      key: 'flop-flip',
      type: 'toggle',
      title: 'Flop Flip',
      onPress: undefined,
      value: undefined
    },
    {
      key: 'flop-delay',
      type: 'toggle',
      title: 'Flop Delay',
      onPress: undefined,
      value: undefined
    },
    {
      key: 'flop-spread',
      type: 'toggle',
      title: 'Flop Spread',
      onPress: undefined,
      value: undefined
    },
    {
      key: 'turn-flip',
      type: 'toggle',
      title: 'Turn Flip',
      onPress: undefined,
      value: undefined
    },
    {
      key: 'app-session-count',
      type: 'toggle',
      title: 'App Session Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'aof-info-popup-count',
      type: 'toggle',
      title: 'Reset AoF Pop Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'rabbit-tap-count',
      type: 'toggle',
      title: 'Rabbit Tap Count',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'preflop-extra-timer',
      type: 'toggle',
      title: 'Preflop Extra Timer Tooltip',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'preflop-extra-timer-sheet',
      type: 'toggle',
      title: 'Preflop Extra Timer Sheet',
      onPress: onPressMoM3,
      value: isM0M3User
    },
    {
      key: 'super-holdem-info-popup-count',
      type: 'toggle',
      title: 'Reset Super Holdem Popup',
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
      onPress: () => store.AppStaticConfigStore.setAppTheme(AppTheme.LIGHT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.LIGHT
    },
    {
      key: 'enable-dark-theme',
      type: 'toggle',
      title: 'Enable Dark Theme',
      onPress: () => store.AppStaticConfigStore.setAppTheme(AppTheme.DARK),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DARK
    },
    {
      key: 'enable-system-theme',
      type: 'toggle',
      title: 'Enable System Theme',
      onPress: () => store.AppStaticConfigStore.setAppTheme(AppTheme.DEFAULT),
      value: store.AppStaticConfigStore.appTheme === AppTheme.DEFAULT
    },
  ]

  const navigationItems = [
    {
      key: 'storybooks',
      type: 'navigation',
      title: 'Storybooks',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'Storybook' }
    },
    {
      key: 'poker-rush',
      type: 'navigation',
      title: 'Poker Rush',
      onPress: handleOpenPokerRush,
    },
    {
      key: 'network-logs',
      type: 'navigation',
      title: 'Network Logs',
      onPress: handleOpenNetworkLogs,
    },
    {
      key: 'poker-shots',
      type: 'navigation',
      title: 'PokerShots',
      redirectionType: REDIRECTION_TYPE.SCREEN,
      redirectionParams: { redirectionUrl: 'PokerShots' }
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
      key: 'chat-bot',
      type: 'navigation',
      title: 'Chat Bot',
      redirectionType: REDIRECTION_TYPE.CHAT_BOT,
      redirectionParams: { redirectionUrl: REDIRECTION_TYPE.CHAT_BOT }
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
      onPress: onOpenVideoPlayerPress,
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
      onPress: onShareLogsPress,
    },
    {
      key: 'delete-logs',
      type: 'navigation',
      title: 'Delete Logs',
      onPress: onDeleteLogsPress,
    },
  ]

  const segmentItems = useMemo(() => {
    const segmentsItemsData = [{
      key: `${userCurrentSegment.segmentKey}`,
      type: 'custom',
      title: `User Segment Key - ${userCurrentSegment.segmentKey}`,
      subTitle: '',
      onPress: () => store.AppConfigStore.fetchAllSegments()
    },
    {
      key: `native-data-${nativeData?.segmentKey}`,
      type: 'custom',
      title: `Native Segment: ${nativeData ? JSON.stringify(nativeData) : 'NOT FOUND'} `,
      subTitle: '',
      onPress: () => getNativeDisplayData()
    }]

    displaySegments.forEach((segment: { segmentKey: string; segmentName: string }, index: number) => {
      segmentsItemsData.push({
        key: `${segment.segmentKey}-${index}`,
        type: 'custom',
        title: segment.segmentName,
        subTitle: segment.segmentKey,
        onPress: () => store.AppStaticConfigStore.fetchAppStaticConfig(false, segment.segmentKey),
      })
    })
    return segmentsItemsData
  }, [displaySegments, userCurrentSegment, nativeData])

  const handleNotificationPermission = () => {
    debugNotificationPermissionGranted()
  }

  const handleResetNotificationSubs = () => {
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
      onPress: handleNotificationPermission,
    },
    {
      key: 'reset notification subs',
      type: 'custom',
      title: 'reset notification subs',
      onPress: handleResetNotificationSubs,
    }
  ]

  const ngeEnvItems = ngeEnvConfig.ngeEnvList.map((item: { key: string }) => {
    return {
      ...item,
      onPress: changeNgeEnv,
      type: 'toggle',
      value: item.key === ngeSelectedEnvConfig.env,
    }
  })

  const gameTableComponents = useMemo(() => {
    if (!gameTableDebugEnabled) return []
    const items = Object.keys(store.AppStaticConfigStore.gameTableComponentsConfig).map(key => ({
      key,
      type: 'toggle',
      title: key.charAt(0).toUpperCase() + key.replace(/([A-Z])/g, " $1").slice(1),
      value: store.AppStaticConfigStore.gameTableComponentsConfig[key],
      onPress: () => store.AppStaticConfigStore.toggleGameTableComponents(key)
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
    { key: 'custom', title: 'Custom', selected: activeTab === 'custom' },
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

  const handleValueChange = (text: string) => {
    appSessionCountValueRef.current = Number(text)
  }

  const handleFlopFlipChange = (text: string) => {
    flopFlipValueRef.current = Number(text)
  }

  const handleFlopDelayChange = (text: string) => {
    flopDelayValueRef.current = Number(text)
  }

  const handleFlopSpreadChange = (text: string) => {
    flopSpreadValueRef.current = Number(text)
  }

  const handleTurnFlipChange = (text: string) => {
    turnFlipValueRef.current = Number(text)
  }

  const onPressAppSessionCountSave = () => {
    store.AppStateStore.setAppSessionCount(Number(appSessionCountValueRef.current))
    store.AppStaticConfigStore.fetchAppStaticConfig(true, store.AppStateStore.userSessionType)
  }

  const onPressFlopFlipSave = () => {
    store.AppStateStore.setFlopFlip(Number(flopFlipValueRef.current))
  }

  const onPressFlopDelaySave = () => {
    store.AppStateStore.setFlopDelay(Number(flopDelayValueRef.current))
  }

  const onPressFlopSpreadSave = () => {
    store.AppStateStore.setFlopSpread(Number(flopSpreadValueRef.current))
  }

  const onPressTurnFlipSave = () => {
    store.AppStateStore.setTurnFlip(Number(turnFlipValueRef.current))
  }

  const resetAofPopUpCount = () => {
    store.AppStateStore.setAoFStackInfoPopUpCount(0)
    store.AppStateStore.setAoFBuyInCount(0)
  }

  const resetSuperHoldemPopUpCount = () => {
    store.AppStateStore.setSuperHoldemStackInfoPopUpCount(0)
  }

  useEffect(() => {
    if (activeTab === 'segment') {
      getNativeDisplayData()
      store.AppConfigStore.fetchAllSegments()
    }
  }, [activeTab])

  const resetRabbitTapEmoji = () => {
    store?.PokerTables?.showRabbitTapEmoji()
  }

  const resetPreflopExtraTimerInfo = () => {
    store?.PokerTables?.resetPreflopExtraTimerInfoCount()
  }

  const resetPreflopExtraTimerSheet = () => {
    store?.PokerTables?.resetPreflopExtraTimerSheetCount()
  }

  const ResetContent = ({ type }) => {
    if (['aof-info-popup-count', 'rabbit-tap-count', 'preflop-extra-timer', 'preflop-extra-timer-sheet', 'super-holdem-info-popup-count'].includes(type)) {
      return (
        <View style={styles.AppSessionContainer}>
          <CustomPressable onPress={type === 'aof-info-popup-count' ? resetAofPopUpCount : type === 'rabbit-tap-count' ? resetRabbitTapEmoji : type === 'preflop-extra-timer' ? resetPreflopExtraTimerInfo : type === 'preflop-extra-timer-sheet' ? resetPreflopExtraTimerSheet : resetSuperHoldemPopUpCount} style={styles.AppSessionSave}>
            <CustomText style={styles.AppSessionSaveText}>Reset</CustomText>
          </CustomPressable>
        </View>
      )
    } else if (['flop-flip', 'flop-delay', 'flop-spread', 'turn-flip'].includes(type)) {
      let onChangeText = handleFlopFlipChange
      let onPress = onPressFlopFlipSave
      let ref = flopFlipRef
      let placeholder = flopFlipValueRef.current

      if (type === 'flop-delay') {
        onChangeText = handleFlopDelayChange
        onPress = onPressFlopDelaySave
        ref = flopDelayRef
        placeholder = flopDelayValueRef.current
      }
      else if (type === 'flop-spread') {
        onChangeText = handleFlopSpreadChange
        onPress = onPressFlopSpreadSave
        ref = flopSpreadRef
        placeholder = flopSpreadValueRef.current
      }
      else if (type === 'turn-flip') {
        onChangeText = handleTurnFlipChange
        onPress = onPressTurnFlipSave
        ref = turnFlipRef
        placeholder = turnFlipValueRef.current
      }
      return (
        <View style={styles.AppSessionContainer}>
          <CustomTextInput
            placeholder={String(placeholder)}
            onChangeText={onChangeText}
            ref={ref}
            style={styles.MenuItemInput}
            keyboardType={'number-pad'}
            maxLength={4}
            placeholderTextColor={colors.inverseBlackWhiteColor}
          />
          <CustomPressable onPress={onPress} style={styles.AppSessionSave}>
            <CustomText style={styles.AppSessionSaveText}>Save</CustomText>
          </CustomPressable>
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
          <CustomText style={styles.AppSessionSaveText}>Save</CustomText>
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
              <CustomText style={styles.TabLabel}>{tab.title}</CustomText>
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
                <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
                <View style={styles.TitleContainer}>
                  {menuItem.title ? <CustomText style={styles.MenuItemTitle}>{menuItem.title}</CustomText> : null}
                  {menuItem.subTitle ? <CustomText style={styles.MenuItemSubTitle}>{menuItem.subTitle}</CustomText> : null}
                </View>
                {['app-session-count', 'aof-info-popup-count', 'rabbit-tap-count', 'preflop-extra-timer', 'preflop-extra-timer-sheet', 'super-holdem-info-popup-count', 'flop-flip', 'flop-delay', 'flop-spread', 'turn-flip'].includes(
                  menuItem.key,
                ) ? (
                  <ResetContent type={menuItem.key} />
                    ) : isToggle ? (
                  <Switch style={styles.MenuItemSwitch} value={menuItem.value} disabled={true} />
                    ) : (
                  <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
                    )}
              </CustomTouchableOpacity>
            )
          },
        )}
      </ScrollView>
    </View>
  )
})
