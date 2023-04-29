import { Alert, ScrollView, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import {
  ClevertapNativeDisplay,
  CustomImage,
  CustomPressable,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  Icon,
  Switch,
  TABS_TYPE,
} from '@components'
import { useStores } from '@models'
import { Device, deeplinkNavigate, images, Storage } from '@utils'
import { config as apiConfig, Logger, UpdateAppIcon } from '@services'
import { useTheme } from '@theme'
import { SnackbarStatus } from '@constants'
import { config } from '@config'

import { makeStyles } from './app-debug.styles'
import { translate } from '@translate'
import { AppTheme } from '../../models/app-static-config'

export const AppDebug = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { setDefaultIcon, setNewIcon } = UpdateAppIcon
  const [imageChanged, setImageChanged] = useState(false)
  // const [mmkvEnabled, setMmkvEnabled] = useState(Storage.MMKV_STORAGE_ENABLED)
  const [activeTab, setActiveTab] = useState('toggle')

  const appSessionCountRef = useRef(null)

  const { rewardsConfig, biometricsConfig, uatConfig } = store.AppStaticConfigStore
  const { isM0M3User, appSessionCount } = store.AppStateStore
  const { showResourceUsageModal, showDebugButton, networkLoggingEnabled, logsEnabled, storyBookEnabled, selectedTabsType } = store.DebuggerStore

  const appSessionCountValueRef = useRef(appSessionCount || 0)

  const navigateTo = useRef((item) => {
    deeplinkNavigate(navigation, item, store)
    store.DebuggerStore.setShowDebugModal(false)
  }).current

  const handleOpenNetworkLogs = useRef(() => {
    store.DebuggerStore.setShowNetworkLogs(true)
  }).current

  const onPressMoM3 = useRef(() => {
    store?.AppStateStore?.isM0M3User
      ? store?.AppStateStore?.setAppSessionCount(1000)
      : store?.AppStateStore?.setAppSessionCount(0)
    store?.AppStaticConfigStore?.fetchAppStaticConfig()
  }).current

  const onPressWelcomeScreenShow = () => {
    store.AuthStore.setTutorialShow(!store.AuthStore.tutorialShow)
  }

  const toggleUAT = () => {
    if (uatConfig.uatEnabled) {
      config.SFS_SERVER.address = config.SFS_SERVER.SFS_ADDRESS_QA
      apiConfig.POKER_NEW_GAME_BASE_URL = apiConfig.POKER_NEW_GAME_BASE_URL_QA
    } else {
      config.SFS_SERVER.address = config.SFS_SERVER.SFS_ADDRESS_UAT
      apiConfig.POKER_NEW_GAME_BASE_URL = apiConfig.POKER_NEW_GAME_BASE_URL_UAT
    }
    store.AppStaticConfigStore.toggleUAT()
  }

  // const onPressToggleMMKVStorage = () => {
  //   setMmkvEnabled(!mmkvEnabled)
  //   Storage.enableMMKVStorage(!mmkvEnabled)
  // }

  const handleResetAsyncStorage = useRef(async () => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }).current

  const openTutorial = useRef(() => {
    // if (store.AuthStore.tutorialShow) {
    if (store.PokerTables.openTables.length < 1) {
      const { setStartTutorialVisible } = store.AppStateStore
      store.DebuggerStore.setShowDebugModal(false)
      setStartTutorialVisible(true)
    } else {
      Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
        { text: translate(`commonMessages.continue`), onPress: () => {} },
      ])
    }
    // }
  }).current

  const openNps = () => {
    store.DebuggerStore.setShowDebugModal(false)
    navigation.navigate('NpsHomeScreen')
  }

  const openVideoPlayer = () => {
    const { learnVideoConfig } = store.AppStaticConfigStore
    if (learnVideoConfig?.videoUrlEn) {
      const width = 200
      const height = Math.round(width / (learnVideoConfig?.videoAspectRatio || 0.46))
      store.AppStateStore.showFloatingVideoPlayer(true, learnVideoConfig?.videoUrlEn, width, height)
    }
  }

  const onChangeIconPress = async () => {
    const res: {[key: string]: any} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      return store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    }
    return setImageChanged(!imageChanged)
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
      key: 'enable-uat',
      type: 'toggle',
      title: 'Enable UAT',
      onPress: toggleUAT,
      value: uatConfig.uatEnabled,
      disabled: Device.isProd && !uatConfig.uatEnabled,
    },
    // {
    //   key: 'mmkv-storage',
    //   type: 'toggle',
    //   title: 'MMKV Storage',
    //   onPress: onPressToggleMMKVStorage,
    //   value: mmkvEnabled
    // },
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
    },
    // {
    //   key: 'all-in-or-fold',
    //   type: 'toggle',
    //   title: 'All-In or Fold',
    //   onPress: store.AppStaticConfigStore.toggleAllinOrFoldGame,
    //   value: allinOrFoldGameConfig.allinOrFoldGameEnabled
    // },
    // {
    //   key: 'flash',
    //   type: 'toggle',
    //   title: 'Flash',
    //   onPress: store.AppStaticConfigStore.toggleZoomGame,
    //   value: zoomGameConfig.zoomGameEnabled
    // },
    {
      key: 'rewards',
      type: 'toggle',
      title: 'Rewards',
      onPress: store.AppStaticConfigStore.toggleRewards,
      value: rewardsConfig.rewardsEnabled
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
    }
  ]

  const navigationItems = [
    {
      key: 'storybooks',
      type: 'navigation',
      title: 'Storybooks',
      redirectionType: 'SCREEN',
      redirectionParams: { redirectionUrl: 'Storybook' }
    },
    {
      key: 'fantasy-cricket',
      type: 'navigation',
      title: 'Fantasy Cricket',
      redirectionType: 'SCREEN',
      redirectionParams: { redirectionUrl: 'FantasyGameView' }
    },
    {
      key: 'poker-school-introduction',
      type: 'navigation',
      title: 'Poker School Introduction',
      redirectionType: 'SCREEN',
      redirectionParams: { redirectionUrl: 'PokerSchoolIntro' }
    },
    {
      key: 'chat-bot',
      type: 'navigation',
      title: 'Chat Bot',
      redirectionType: 'CHAT_BOT',
      redirectionParams: { redirectionUrl: 'CHAT_BOT' }
    },
    {
      key: 'network-logs',
      type: 'navigation',
      title: 'Network Logs',
      onPress: handleOpenNetworkLogs,
    },
    {
      key: 'interactive-tutorial',
      type: 'navigation',
      title: 'Interactive Tutorial',
      redirectionType: 'SCREEN',
      onPress: openTutorial
    },
    {
      key: 'national-poker-series',
      type: 'navigation',
      title: 'National Poker Series',
      redirectionType: 'SCREEN',
      onPress: openNps
    },
    {
      key: 'open-floating-player',
      type: 'navigation',
      title: 'Open Floating Player',
      onPress: openVideoPlayer,
    },
    {
      key: 'dial-pad',
      type: 'navigation',
      title: 'Dial Pad',
      redirectionType: 'DIAL_NUMBER',
      redirectionParams: { redirectionUrl: '+919876543210' }
    },
  ]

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
    }
  ]

  const gameTableComponents = Object.keys(store.AppStaticConfigStore.gameTableComponentsConfig).map(key => ({
    key,
    type: 'toggle',
    title: key.charAt(0).toUpperCase() + key.replace(/([A-Z])/g, " $1").slice(1),
    value: store.AppStaticConfigStore.gameTableComponentsConfig[key],
    onPress: () => store.AppStaticConfigStore.toggleGameTableComponents(key)
  }))

  const tabs = [
    { key: 'toggle', title: 'Toggle', selected: activeTab === 'toggle' },
    { key: 'navigation', title: 'Navigation', selected: activeTab === 'navigation' },
    { key: 'gameTable', title: 'Game Table', selected: activeTab === 'gameTable' },
    { key: 'custom', title: 'Custom', selected: activeTab === 'custom' },
  ]

  const menuItems = {
    toggle: toggleItems,
    navigation: navigationItems,
    gameTable: gameTableComponents,
    custom: customItems
  }

  const handleValueChange = (text) => {
    appSessionCountValueRef.current = Number(text)
  }

  const onPressAppSessionCountSave = () => {
    store?.AppStateStore?.setAppSessionCount(Number(appSessionCountValueRef.current))
    store?.AppStaticConfigStore?.fetchAppStaticConfig()
  }

  const resetAofPopUpCount = () => {
    store?.AppStateStore?.setAoFStackInfoPopUpCount(0)
    store?.AppStateStore?.setAoFBuyInCount(0)
  }

  const resetRabbitTapEmojiCount = () => {
    store?.PokerTables?.resetRabbitTapEmojiFrequency()
  }

  const ResetContent = ({ type }) => {
    return ['aof-info-popup-count', 'rabbit-tap-count'].includes(type) ? (
      <View style={styles.AppSessionContainer}>
        <CustomPressable onPress={type === 'rabbit-tap-count' ? resetRabbitTapEmojiCount : resetAofPopUpCount} style={styles.AppSessionSave}>
          <CustomText style={styles.AppSessionSaveText}>Reset</CustomText>
        </CustomPressable>
      </View>
    ) : (
      <View style={styles.AppSessionContainer}>
        <CustomTextInput
          placeholder={String(appSessionCountValueRef.current)}
          onChangeText={handleValueChange}
          ref={appSessionCountRef}
          style={styles.MenuItemInput}
          keyboardType={'number-pad'}
          maxLength={4}
        />
        <CustomPressable onPress={onPressAppSessionCountSave} style={styles.AppSessionSave}>
          <CustomText style={styles.AppSessionSaveText}>Save</CustomText>
        </CustomPressable>
      </View>
    )
  }

  return (

    <ScrollView style={styles.Container} contentContainerStyle={styles.SubContainer} showsVerticalScrollIndicator={false}>

      <ClevertapNativeDisplay />

      <View style={styles.TabsContainer}>
        {
          tabs.map(tab => (
            <CustomTouchableOpacity key={tab.key} style={tab.selected ? styles.SelectedTabContainer : styles.TabContainer} onPress={() => setActiveTab(tab.key)}>
              <CustomText style={styles.MenuItemText}>{tab.title}</CustomText>
            </CustomTouchableOpacity>
          ))
        }
      </View>
      {
        menuItems[activeTab]?.map(menuItem => {
          if (menuItem.disabled) return null
          const isToggle = menuItem.type === 'toggle'
          const isNavigation = menuItem.type === 'navigation'
          return (
            <CustomTouchableOpacity
              key={menuItem.key}
              style={styles.MenuItem}
              onPress={() => {
                if (menuItem.onPress) {
                  menuItem.onPress()
                } else if (isNavigation) {
                  navigateTo(menuItem)
                }
              }}
            >
              <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
              <CustomText style={styles.MenuItemText}>{menuItem.title}</CustomText>
              {
                ['app-session-count', 'aof-info-popup-count', 'rabbit-tap-count'].includes(menuItem.key)
                  ? <ResetContent type={menuItem.key} />
                  : isToggle
                    ? <Switch style={styles.MenuItemSwitch} value={menuItem.value} disabled={true} />
                    : <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
              }
            </CustomTouchableOpacity>
          )
        })
      }
    </ScrollView>
  )
})
