import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device, images } from '@utils'
import { Logger, UpdateAppIcon } from '@services'
import { LOBBY_ID, SnackbarStatus } from '@constants'

import { makeStyles } from './debug-items.styles'
import { config } from '@config'

export const DebugItems = observer(({ navigateToScreen, closeDrawer } : any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { setDefaultIcon, setNewIcon } = UpdateAppIcon

  const { rewardsConfig, zoomGameConfig, biometricsConfig, allinOrFoldGameConfig, uatConfig, logsEnabled } = store.AppStaticConfigStore

  const [imageChanged, setImagechanged] = useState(false)

  Logger.logsEnabled = logsEnabled

  const openTutorial = useRef(() => {
    closeDrawer?.()
    navigation.navigate('PokerTableMain', {
      openTableIds: [
        {
          id: 'Tutorial',
          roomId: 'Tutorial',
          serverAddress: '',
          lobbyId: LOBBY_ID.TUTORIAL,
          gameId: 1,
          uniquePlayerId: 100,
          zoomConfigId: 1,
          numberOfSeats: 4,
          isSitOutDummyTable: false,
          isDummy: true,
          showTutorial: true,
        },
      ],
      disableAnimation: true,
    })
  }).current

  const openChatBot = useRef(() => {
    closeDrawer?.()
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }).current

  const openPokerShuffleGeneric = useRef(() => {
    closeDrawer?.()
    store.PokerShuffledStore.setShuffleModalVisible(true, true)
  }).current

  const openPokerShuffle = useRef(() => {
    closeDrawer?.()
    store.PokerShuffledStore.setShuffleModalVisible(true, false)
  }).current

  const onChangeIconPress = async () => {
    const res: {[key: string]: any} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      return store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    }
    return setImagechanged(!imageChanged)
  }

  const onPressPokerSchoolIntro = () => {
    navigateToScreen('PokerSchoolIntro', {})
  }

  const onPressMoM3 = () => {
    store?.AppStateStore?.isM0M3User
      ? store?.AppStateStore?.setAppSessionCount(1000)
      : store?.AppStateStore?.setAppSessionCount(0)
    store?.AppStaticConfigStore?.fetchAppStaticConfig()
  }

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

  if (Device.isRelease) {
    return null
  } else {
    return (
      <>
        <CustomTouchableOpacity style={styles.Button} onPress={openPokerShuffle}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Poker Shuffle</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={openPokerShuffleGeneric}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Poker Shuffle - New User</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressMoM3}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{store?.AppStateStore?.isM0M3User ? 'View Normal Journey' : 'View M0-M3 Journey'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressPokerSchoolIntro}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Poker School Intro</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={() => navigation.navigate('HomePracticeGames')}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Practice Games</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleLogsEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{logsEnabled ? 'Disable Logging' : 'Enable Logging'}</CustomText>
        </CustomTouchableOpacity>
        {!Device.isProd && <CustomTouchableOpacity style={styles.Button} onPress={toggleUAT}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{uatConfig.uatEnabled ? 'Disable UAT' : 'Enable UAT'}</CustomText>
        </CustomTouchableOpacity>}
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleRewards}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{rewardsConfig.rewardsEnabled ? 'Disable Rewards' : 'Enable Rewards'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleZoomGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{zoomGameConfig.zoomGameEnabled ? 'Disable Zoom Game' : 'Enable Zoom Game'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleAllinOrFoldGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{allinOrFoldGameConfig.allinOrFoldGameEnabled ? 'Disable All-in or Fold Game' : 'Enable All-in or Fold Game'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onChangeIconPress}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{'Change icon'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleForceBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{biometricsConfig.force ? 'Dont Force Biometrics on Login' : 'Force Biometrics on Login'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>{biometricsConfig.enabled ? 'Disable Biometrics on Login' : 'Enable Biometrics on Login'}</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={() => navigateToScreen('FantasyGameView')}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Fantasy Cricket</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={() => store.DebuggerStore.setShowNetworkLogs(true)}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Show Network Logs</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={openChatBot}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Chat Bot</CustomText>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={openTutorial}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Interactive Tutorial</CustomText>
        </CustomTouchableOpacity>

      </>
    )
  }
})
