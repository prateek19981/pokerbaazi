import { Text } from 'react-native'
import React, { useCallback, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { Device, images } from '@utils'
import { ChatBot, Logger } from '@services'
import { config } from '@config'

import { makeStyles } from './debug-items.styles'

export const DebugItems = observer(({ navigateToScreen, closeDrawer } : any) => {
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { rewardsConfig, zoomGameConfig, biometricsConfig, chatBotConfig } = store.AppStaticConfigStore
  const { personalInformation } = store.UserStore

  const [logsEnabled, setLogsEnabled] = useState(Logger.logsEnabled)

  const openChatBot = useCallback(() => {
    const { uuid, username, mobile, email } = personalInformation
    closeDrawer?.()
    if (chatBotConfig.enabled) {
      ChatBot.startChat(uuid, username, mobile, email)
    } else {
      navigateToScreen('BrowserView', {
        uri: config.CHAT_BOT_URL
          .replace('__AUTH_CODE__', username)
          .replace('__USERNAME__', username)
          .replace('__EMAIL__', email)
          .replace('__MOBILE__', mobile)
          .replace('__AUTH_ID__', uuid),
        title: 'Chat Bot',
        showHeader: false
      })
    }
  }, [personalInformation, chatBotConfig])

  const onPressToggleLogs = useRef(() => {
    Logger.toggleLogs()
    setLogsEnabled(Logger.logsEnabled)
  }).current

  if (Device.isRelease) {
    return null
  } else {
    return (
      <>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressToggleLogs}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{logsEnabled ? 'Disable Logging' : 'Enable Logging'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleRewards}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{rewardsConfig.rewardsEnabled ? 'Disable Rewards' : 'Enable Rewards'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleZoomGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{zoomGameConfig.zoomGameEnabled ? 'Disable Zoom Game' : 'Enable Zoom Game'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleForceBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{biometricsConfig.force ? 'Dont Force Biometrics on Login' : 'Force Biometrics on Login'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleBiometrics}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{biometricsConfig.enabled ? 'Disable Biometrics on Login' : 'Enable Biometrics on Login'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={() => navigateToScreen('FantasyGameView')}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Fantasy Cricket</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={() => store.DebuggerStore.setShowNetworkLogs(true)}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Show Network Logs</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={openChatBot}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Open Chat Bot</Text>
        </CustomTouchableOpacity>
      </>
    )
  }
})
