import { Alert, ScrollView } from 'react-native'
import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { StackActions, useNavigation } from '@react-navigation/native'

import { ClevertapNativeDisplay, CustomImage, CustomText, CustomTouchableOpacity, Switch } from '@components'
import { useStores } from '@models'
import { codePush, deeplinkNavigate, images, Storage } from '@utils'
import { Logger, UpdateAppIcon } from '@services'
import { Icon, useTheme } from '@theme'
import { LOBBY_ID, SnackbarStatus } from '@constants'
import { config } from '@config'
import { translate } from '@translate'

import { makeStyles } from './app-debug.styles'

export const AppDebug = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { setDefaultIcon, setNewIcon } = UpdateAppIcon
  const [imageChanged, setImageChanged] = useState(false)
  const [mmkvEnabled, setMmkvEnabled] = useState(Storage.MMKV_STORAGE_ENABLED)

  const { rewardsConfig, zoomGameConfig, biometricsConfig, allinOrFoldGameConfig, newBlocksEnabled, uatConfig, riveAnimations, showAllInTriangle } = store.AppStaticConfigStore
  const { isM0M3User, isBottom, tableAnimations } = store.AppStateStore
  const { showResourceUsageModal, showDebugButton, networkLoggingEnabled, tableLogsEnabled, logsEnabled, storyBookEnabled } = store.DebuggerStore

  const navigateTo = useRef((screen:string, params?:any) => {
    navigation.navigate(screen, params)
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

  const toggleUAT = () => {
    if (uatConfig.uatEnabled) {
      config.SFS_SERVER.address = config.SFS_SERVER.SFS_ADDRESS_QA
      config.POKER_NEW_GAME_BASE_URL = config.POKER_NEW_GAME_BASE_URL_QA
      config.SFS_SERVER.useSSL = false
    } else {
      config.SFS_SERVER.address = config.SFS_SERVER.SFS_ADDRESS_UAT
      config.POKER_NEW_GAME_BASE_URL = config.POKER_NEW_GAME_BASE_URL_UAT
      config.SFS_SERVER.useSSL = true
    }
    store.AppStaticConfigStore.toggleUAT()
  }

  const onPressToggleTabs = () => {
    store.AppStateStore.toggleTabType()
    codePush.default.restartApp(false)
  }

  const onPressToggleTableAnimations = () => {
    store.AppStateStore.toggleTableAnimations()
  }

  const onPressToggleMMKVStorage = () => {
    setMmkvEnabled(!mmkvEnabled)
    Storage.enableMMKVStorage(!mmkvEnabled)
  }

  const handleResetAsyncStorage = useRef(async () => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }).current

  const openChatBot = useRef(() => {
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }).current

  const openFantasyGameView = useRef(() => {
    navigateTo('HomeNavigator', { screen: 'FantasyGameView' })
  }).current

  const openPokerSchoolIntro = useRef(() => {
    navigateTo('HomeNavigator', { screen: 'PokerSchoolIntro' })
  }).current

  const openStorybook = useRef(() => {
    navigateTo('Storybook')
  }).current

  const openTutorial = useRef(() => {
    if (store.PokerTables.openTables.length === 0) {
      navigateTo('PokerTableMain', {
        openTableIds: [
          {
            id: 'Tutorial',
            roomId: 'Tutorial',
            serverAddress: '',
            lobbyId: LOBBY_ID.TUTORIAL,
            gameId: 1,
            uniquePlayerId: 100,
            zoomConfigId: 1,
            numberOfSeats: 3,
            isSitOutDummyTable: false,
            isDummy: true,
            showTutorial: true,
          },
        ],
        disableAnimation: true,
      })
      navigation.dispatch(StackActions.popToTop())

    } else {
      Alert.alert(
        translate(`tutorial.alreadyJoined`),
        translate(`tutorial.alreadyActiveTable`),
        [
          { text: translate(`commonMessages.continue`), onPress: () => { } }
        ]
      )
    }
  }).current

  const onChangeIconPress = async () => {
    const res: {[key: string]: any} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      return store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    }
    return setImageChanged(!imageChanged)
  }

  return (

    <ScrollView style={styles.Container} contentContainerStyle={styles.SubContainer}>

        <ClevertapNativeDisplay />

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openStorybook} >
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Storybooks</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.DebuggerStore.toggleShowResourceUsageModal} >
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Resources Usage</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
          <Switch style={styles.MenuItemSwitch} value={showResourceUsageModal} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.DebuggerStore.toggleDebugButton} >
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Debug Button</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
          <Switch style={styles.MenuItemSwitch} value={showDebugButton} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleLogsEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable App Logs</CustomText>
          <Switch style={styles.MenuItemSwitch} value={logsEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleNewBlocksEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>New Poker Animations</CustomText>
          <Switch style={styles.MenuItemSwitch} value={newBlocksEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={onPressToggleTableAnimations}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Table Animations</CustomText>
          <Switch style={styles.MenuItemSwitch} value={tableAnimations} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={onPressToggleMMKVStorage}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>MMKV Storage</CustomText>
          <Switch style={styles.MenuItemSwitch} value={mmkvEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleRiveAnimations}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Rive Animations</CustomText>
          <Switch style={styles.MenuItemSwitch} value={riveAnimations} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleShowAllInTriangle}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Show All In Triangle on all seats</CustomText>
          <Switch style={styles.MenuItemSwitch} value={showAllInTriangle} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={toggleUAT}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable UAT</CustomText>
          <Switch style={styles.MenuItemSwitch} value={uatConfig.uatEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={onPressToggleTabs}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Use Bottom Tabs</CustomText>
          <Switch style={styles.MenuItemSwitch} value={isBottom} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={onPressMoM3}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>View M0-M3 Journey</CustomText>
          <Switch style={styles.MenuItemSwitch} value={isM0M3User} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleRewards}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable Rewards</CustomText>
          <Switch style={styles.MenuItemSwitch} value={rewardsConfig.rewardsEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleZoomGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable Flash</CustomText>
          <Switch style={styles.MenuItemSwitch} value={zoomGameConfig.zoomGameEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleAllinOrFoldGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable All-in/Fold</CustomText>
          <Switch style={styles.MenuItemSwitch} value={allinOrFoldGameConfig.allinOrFoldGameEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.DebuggerStore.toggleTableLogsEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable Table Logs</CustomText>
          <Switch style={styles.MenuItemSwitch} value={tableLogsEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable Biometrics On Login</CustomText>
          <Switch style={styles.MenuItemSwitch} value={biometricsConfig.enabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleForceBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Force Biometrics On Login</CustomText>
          <Switch style={styles.MenuItemSwitch} value={biometricsConfig.force} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.DebuggerStore.toggleNetworkLogging}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Network Logging</CustomText>
          <Switch style={styles.MenuItemSwitch} value={networkLoggingEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.DebuggerStore.toggleStorybookEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Storybook</CustomText>
          <Switch style={styles.MenuItemSwitch} value={storyBookEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openFantasyGameView}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Fantasy Cricket</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openPokerSchoolIntro}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Poker School Introduction</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openChatBot}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Chat Bot</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={handleOpenNetworkLogs}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Show Network Logs</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={onChangeIconPress}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Change App Icon</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={handleResetAsyncStorage} >
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Clear async storage</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openTutorial} >
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Interactive Tutorial</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

    </ScrollView>
  )
})
