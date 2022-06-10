import React, { useCallback, FunctionComponent, useEffect, useRef, useState } from 'react'
import { Linking, ScrollView, Text, View, TouchableOpacity } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { useDrawerStatus } from '@react-navigation/drawer'

import { Divider, IconAvatar, CustomImage, CustomTouchableOpacity, LottieView } from '@components'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { Device, getDisplayVersion, images, isHermes, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { config } from '@config'

import HandHistoryIcon from './assets/hand-history.svg'
import SettingsIcon from './assets/settings-icon.svg'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { makeStyles } from './lobby-drawer.styles'
import NewLottie from './assets/new-lottie.json'
import { Logger } from '@services'

export const LobbyDrawer: FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { avatarImage, userNickname } = store.AuthStore
  const { personalInformation, userNameDetails } = store.UserStore
  const { rewardsConfig, zoomGameConfig, biometricsConfig, socialMedia } = store.AppStaticConfigStore

  const onPressLogout = useCallback(async () => {
    await store.AuthStore.logout()
  }, [])

  const [logsEnabled, setLogsEnabled] = useState(Logger.logsEnabled)
  const onPressToggleLogs = useCallback(async () => {
    Logger.toggleLogs()
    setLogsEnabled(Logger.logsEnabled)
  }, [])

  const newRef = useRef(null)
  const isDrawerOpen = useDrawerStatus() === 'open'

  useEffect(() => {
    if (isDrawerOpen) {
      newRef && newRef.current && newRef.current.play()
    } else {
      newRef && newRef.current && newRef.current.pause()
    }
  }, [isDrawerOpen])

  const onPressNavigateToScreen = useCallback((screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }, [])

  const handleOnPress = (item) => {
    trackEventCleverTap(TRACK_EVENTS.SOCIAL_MEDIA_ITEM_CLICK.replace('_ITEM_', item.key), store.AuthStore)
    Linking.openURL(item.redirectionUrl)
  }

  const renderSocialMediaIcons = () => {
    return socialMedia.map(item => (
      <CustomTouchableOpacity key={item.key} onPress={() => handleOnPress(item)} style={styles.SocialMediaIconContainer}>
        <CustomImage source={{ uri: item.imageUrl }} style={styles.SocialMediaIcon}/>
      </CustomTouchableOpacity>
    ))
  }

  const handleEditIconPress = () => navigation.navigate('DrawerMyInfo')

  return (
    <View style={styles.Container}>
      <CustomTouchableOpacity style={styles.UserInfoContainer} onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })}>
        <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
        <View style={styles.UserDetails}>
          <Text ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
            {userNickname}
          </Text>
          {
            !userNameDetails?.isChanged && userNameDetails?.sessionCount > 0 && userNameDetails?.sessionCount < 3
              ? <TouchableOpacity activeOpacity={0.9} onPress={handleEditIconPress} style={styles.EditUsernameContainer}>
                <Text ellipsizeMode={'tail'} numberOfLines={1} style={[styles.UserNickname, styles.EditUsernameText]}>
                  Edit Username
                </Text>
                <CustomImage source={images['edit_icon']} style={styles.EditUsernameIcon} />
              </TouchableOpacity>
              : null
          }
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} size={16} color={colors.palette.white} />
        </View>
      </CustomTouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })}>
          <Icon name={'lobby-drawer-my-profile'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>My Profile</Text>
        </CustomTouchableOpacity>
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Cashier')}>
            <Icon name={'lobby-drawer-cashier'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Cashier</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierOffers')}>
            <Icon name={'lobby-drawer-promotion'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Deposit Offers</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && rewardsConfig.rewardsEnabled && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Rewards')}>
            <Icon name={'footer-rewards-inactive'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Rewards 2.0</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyCareer')}>
            <Icon name={'lobby-drawer-my-career'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Career</Text>
            <LottieView style={styles.LottieNewTag} source={NewLottie} autoPlay={false} loop={true} ref={newRef}/>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('CashierTransactions')}>
            <Icon name={'lobby-drawer-my-transactions'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Transactions</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerMyTickets')}>
            <Icon name={'lobby-drawer-my-tickets'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>My Tickets</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })}>
            <Icon name={'lobby-drawer-leaderboard'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Leaderboards</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('DrawerHandHistory')}>
            <HandHistoryIcon fill={colors.inverseBlackWhiteColor} />
            <Text style={styles.MenuItemText}>Hand History</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFull && (
          <>
            <CustomTouchableOpacity
              style={styles.Button}
              onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false, })}
            >
              <Icon name={'fair-play'} size={20} style={styles.MenuIconColor} />
              <Text style={styles.MenuItemText}>Baazi Fair Play</Text>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('More')}>
              <SettingsIcon width={20} height={20} fill={colors.inverseBlackWhiteColor} />
              <Text style={styles.MenuItemText}>{'Settings & More'}</Text>
            </CustomTouchableOpacity>
          </>
        )}
        {Device.isFree && (
          <CustomTouchableOpacity
            style={styles.Button}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', {
                uri: config.HOW_TO_PLAY_POKER,
                title: 'How To Play Poker',
              })
            }
          >
            <Icon name={'table-hands'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>How To Play Poker</Text>
          </CustomTouchableOpacity>
        )}
        {Device.isFree && (
          <CustomTouchableOpacity
            style={styles.Button}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', {
                uri: config.TERMS_OF_USE_FREE,
                title: 'Terms of Use',
              })
            }
          >
            <Icon name={'more-terms'} size={20} style={styles.MenuIconColor} />
            <Text style={styles.MenuItemText}>Terms of Use</Text>
          </CustomTouchableOpacity>
        )}
        {
          !Device.isRelease && (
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
              <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('FantasyGameView')}>
                <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
                <Text style={styles.MenuItemText}>Fantasy Cricket</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.Button} onPress={() => store.DebuggerStore.setShowNetworkLogs(true)}>
                <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
                <Text style={styles.MenuItemText}>Show Network Logs</Text>
              </CustomTouchableOpacity>
              <CustomTouchableOpacity style={styles.Button} onPress={() => onPressNavigateToScreen('BrowserView', {
                uri: config.CHAT_BOT_URL
                  .replace('__AUTH_CODE__', personalInformation.username)
                  .replace('__USERNAME__', personalInformation.username)
                  .replace('__EMAIL__', personalInformation.email)
                  .replace('__MOBILE__', personalInformation.mobile)
                  .replace('__AUTH_ID__', personalInformation.uuid),
                title: 'Chat Bot',
                showHeader: false
              })}>
                <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
                <Text style={styles.MenuItemText}>Open Chat Bot</Text>
              </CustomTouchableOpacity>
            </>
          )
        }
        <CustomTouchableOpacity style={styles.Button} onPress={onPressLogout} >
          <Icon name={'table-drawer-exit'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.MenuItemText}>Logout</Text>
        </CustomTouchableOpacity>
      </ScrollView>
      {
        socialMedia?.length ? (
          <>
            <Divider style={styles.Divider} />
            <View style={styles.IconContainer}>{renderSocialMediaIcons()}</View>
          </>
        ) : null
      }
      <CustomTouchableOpacity
        style={styles.HelpContainer}
        onPress={() => {
          const queryString = store.UserStore.getProfileQueryString()
          navigation.navigate('BrowserView', {
            uri: Device.isFree ? config.SUPPORT_FREE : `${config.HELP_DESK}?${queryString}`,
            title: 'Helpdesk',
            showHeader: false,
          })
        }}
        disabled={Device.isSchool}
      >
        {!Device.isSchool && <View style={styles.HelpIconText}>
          <Icon name={'lobby-drawer-help-desk'} size={20} style={styles.MenuIconColor} />
          <Text style={styles.HelpText}>Helpdesk</Text>
          <Icon style={styles.HelpArrow} name={'lobby-drawer-arrow'} size={10} />
        </View>}
        <View style={styles.AppVersionContainer}>
          <Text style={styles.AppVersionText}>App Version: {getDisplayVersion()}</Text>
          {Device.isIOS &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_ios_logo']} />
            </View>
          }
          {Device.isAndroid &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_android_logo']} />
            </View>
          }
          {Device.isDebug && isHermes && (
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_hermes_logo']} />
            </View>
          )}
          {Device.isDebug &&
            <View style={styles.AppVersionLogoContainer}>
              <CustomImage style={styles.AppVersionLogo} source={images['image_bug']} />
            </View>
          }
        </View>
      </CustomTouchableOpacity>
    </View>
  )
})
