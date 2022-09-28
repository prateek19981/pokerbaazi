import { View } from 'react-native'
import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { Switch, CustomImage, CustomTouchableOpacity, CustomText } from '@components'
import { useStores } from '@models'
import { deeplinkNavigate, images, Storage } from '@utils'
import { Logger } from '@services'
import { Icon } from '@theme'

import { styles } from './options.styles'

export const Options = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { rewardsConfig, zoomGameConfig, biometricsConfig, allinOrFoldGameConfig, newBlocksEnabled, optionsOpen, logsEnabled } = store.AppStaticConfigStore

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

  return (
    <>

      <CustomTouchableOpacity style={styles.Toggle} onPress={onToggleOptions}>
        <View style={styles.ToggleArrowWrap}>
          <Animated.View style={[styles.ToggleArrow, toggleStyle]}/>
        </View>
        <CustomText style={styles.ToggleText}>Developer & Tester Options</CustomText>
        <View style={styles.ToggleLine}/>
      </CustomTouchableOpacity>

      <Animated.View style={[styles.Container, optionStyle]}>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleLogsEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable app logs</CustomText>
          <Switch style={styles.MenuItemSwitch} value={logsEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleNewBlocksEnabled}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable new blocks</CustomText>
          <Switch style={styles.MenuItemSwitch} value={newBlocksEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleRewards}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable rewards</CustomText>
          <Switch style={styles.MenuItemSwitch} value={rewardsConfig.rewardsEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleZoomGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable zoom game</CustomText>
          <Switch style={styles.MenuItemSwitch} value={zoomGameConfig.zoomGameEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleAllinOrFoldGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable all-in or fold game</CustomText>
          <Switch style={styles.MenuItemSwitch} value={allinOrFoldGameConfig.allinOrFoldGameEnabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Enable biometrics on login</CustomText>
          <Switch style={styles.MenuItemSwitch} value={biometricsConfig.enabled} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={store.AppStaticConfigStore.toggleForceBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Force biometrics on login</CustomText>
          <Switch style={styles.MenuItemSwitch} value={biometricsConfig.force} disabled={true} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openFantasyGameView}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open fantasy cricket</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openPokerSchoolIntro}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open poker school intro</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={openChatBot}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Open chat bot</CustomText>
          <Icon style={styles.MenuItemIcon} name={'more-arrow'} />
        </CustomTouchableOpacity>

        <CustomTouchableOpacity style={styles.MenuItem} onPress={handleOpenNetworkLogs}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <CustomText style={styles.MenuItemText}>Show network logs</CustomText>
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
