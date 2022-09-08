import { Text } from 'react-native'
import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { deeplinkNavigate, Device, images } from '@utils'
import { Logger, UpdateAppIcon } from '@services'

import { makeStyles } from './debug-items.styles'
import { SnackbarStatus } from '@constants'

export const DebugItems = observer(({ navigateToScreen, closeDrawer } : any) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { setDefaultIcon, setNewIcon } = UpdateAppIcon

  const { rewardsConfig, zoomGameConfig, biometricsConfig, allinOrFoldGameConfig } = store.AppStaticConfigStore

  const [logsEnabled, setLogsEnabled] = useState(Logger.logsEnabled)
  const [imageChanged, setImagechanged] = useState(false)

  const openChatBot = useRef(() => {
    closeDrawer?.()
    deeplinkNavigate(navigation, { redirectionType: 'CHAT_BOT' }, store)
  }).current

  const onPressToggleLogs = useRef(() => {
    Logger.toggleLogs()
    setLogsEnabled(Logger.logsEnabled)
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

  const onPressClaims = () => {
    navigateToScreen('RecentClaims', {})
  }
  const onPressTargetDetail = () => {
    navigateToScreen('TargetDetails')
  }

  const onPressTargetSummary = () => {
    navigateToScreen('TargetSummary')
  }
  const onPressClaimDetail = () => {
    navigateToScreen('ClaimedDetails', {})
  }

  if (Device.isRelease) {
    return null
  } else {
    return (
      <>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressMoM3}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{store?.AppStateStore?.isM0M3User ? 'View Normal Journey' : 'View M0-M3 Journey'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressPokerSchoolIntro}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Poker School Intro</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressClaims}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Recent Claims</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressClaimDetail}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Claim Details</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressToggleLogs}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{logsEnabled ? 'Disable Logging' : 'Enable Logging'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressTargetDetail}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Target Details</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onPressTargetSummary}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>Target Summary</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleRewards}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{rewardsConfig.rewardsEnabled ? 'Disable Rewards' : 'Enable Rewards'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleZoomGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{zoomGameConfig.zoomGameEnabled ? 'Disable Zoom Game' : 'Enable Zoom Game'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={store.AppStaticConfigStore.toggleAllinOrFoldGame}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{allinOrFoldGameConfig.allinOrFoldGameEnabled ? 'Disable All-in or Fold Game' : 'Enable All-in or Fold Game'}</Text>
        </CustomTouchableOpacity>
        <CustomTouchableOpacity style={styles.Button} onPress={onChangeIconPress}>
          <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
          <Text style={styles.MenuItemText}>{'Change icon'}</Text>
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
