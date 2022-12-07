import { View } from 'react-native'
import React, { useCallback, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { Switch, CustomImage, CustomTouchableOpacity, CustomText, ClevertapNativeDisplay } from '@components'
import { useStores } from '@models'
import { codePush, deeplinkNavigate, images, Storage } from '@utils'
import { Logger, UpdateAppIcon } from '@services'
import { makeStyles } from './options.styles'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Icon, useTheme } from '@theme'
import { LOBBY_ID, SnackbarStatus } from '@constants'
import { config } from '@config'

export const Options = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { setDefaultIcon, setNewIcon } = UpdateAppIcon
  const [imageChanged, setImageChanged] = useState(false)

  const { rewardsConfig, zoomGameConfig, biometricsConfig, allinOrFoldGameConfig, newBlocksEnabled, optionsOpen, logsEnabled, uatConfig, tableLogsEnabled, riveAnimations, showAllInTriangle } = store.AppStaticConfigStore
  const { isM0M3User, isBottom } = store.AppStateStore

  Logger.logsEnabled = logsEnabled

  const optionsOpenState = useSharedValue(optionsOpen)

  const toggleStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: optionsOpenState.value ? 0 : -11 },
        { rotate: '45deg' },
      ]
    }
  })

  const optionStyle = useAnimatedStyle(() => {
    return {
      display: optionsOpenState.value ? 'flex' : 'none'
    }
  })

  const onToggleOptions = useCallback(() => {
    store.AppStaticConfigStore.toggleOptionsOpen()
    optionsOpenState.value = !optionsOpenState.value
  }, [])

  const handleOpenNetworkLogs = useCallback(() => {
    store.DebuggerStore.setShowNetworkLogs(true)
  }, [])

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

  const openTutorial = useRef(() => {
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

  const handleResetAsyncStorage = useCallback(async () => {
    try {
      await Storage.clear()
    } catch (err) {
      Logger.error('Error while clearing async-storage: ', err)
    }
  }, [])

  const openChatBot = useCallback(() => {
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }, [])

  const openFantasyGameView = useCallback(() => {
    navigation.navigate('HomeNavigator', { screen: 'FantasyGameView' })
  }, [])

  const openPokerSchoolIntro = useCallback(() => {
    navigation.navigate('HomeNavigator', { screen: 'PokerSchoolIntro' })
  }, [])

  const onChangeIconPress = async () => {
    const res: {[key: string]: any} | null = imageChanged ? await setDefaultIcon() : await setNewIcon()
    if (res?.error && !res?.data) {
      return store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: res?.error }, { translate: false })
    }
    return setImageChanged(!imageChanged)
  }

  return (
    <>
      <CustomTouchableOpacity style={styles.Toggle} onPress={onToggleOptions}>
        <View style={styles.ToggleLine}/>
        <CustomText style={styles.ToggleText}>Developer & Tester Options</CustomText>
        <View style={styles.ToggleArrowWrap}>
          <Animated.View style={[styles.ToggleArrow, toggleStyle]}/>
        </View>
        <View style={styles.ToggleLine}/>
      </CustomTouchableOpacity>

      <Animated.View style={[styles.Container, optionStyle]}>

        <ClevertapNativeDisplay />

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

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleRiveAnimations}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Rive Animations</CustomText>
          <Switch style={styles.MenuItemSwitch} value={riveAnimations} disabled={true} />
        </CustomTouchableOpacity>

        { newBlocksEnabled && (<>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockTimeExtraEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Time Extra</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockTimeExtraEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockHandStrengthEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Hand Strength</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockHandStrengthEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockDetailsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Details</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockDetailsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockRitEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Rit</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockRitEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockBankChipsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Bank Chips </CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockBankChipsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockOpenCardsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Open Cards </CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockOpenCardsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockDealersEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Dealers </CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockDealersEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockDealCardsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Deal Cards</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockDealCardsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockUserChipsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block User Chips</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockUserChipsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockPlayersEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Players</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockPlayersEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockTimingsEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Timings</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockTimingsEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockWinnersEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Winners</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockWinnersEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockChatsBubbleEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Chats Bubble</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockChatsBubbleEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockEmojisEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Emojis</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockEmojisEnabled} disabled={true} />
          </CustomTouchableOpacity>

          <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBlockStatusesEnabled}>
            <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            <CustomText style={styles.MenuItemText}>Block Statuses</CustomText>
            <Switch style={styles.MenuItemSwitch} value={store.AppStaticConfigStore.blockStatusesEnabled} disabled={true} />
          </CustomTouchableOpacity>

        </>)}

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

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleTableLogsEnabled}>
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

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openTutorial}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open Interactive Tutorial</CustomText>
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

      </Animated.View>

    </>
  )
})
