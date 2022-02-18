import React, { useCallback, FunctionComponent } from 'react'
import { Alert, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Divider, IconAvatar, CustomImage } from '@components'
import { useStores } from '@models'
import { Device, getDisplayVersion, images, isHermes, trackEventCleverTap } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'

import HandHistoryIcon from './assets/hand-history.svg'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { styles } from './lobby-drawer.styles'
import { FileLogger } from 'react-native-file-logger'

export const LobbyDrawer: FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { avatarImage, userNickname } = store.AuthStore
  const { rewardsEnabled, socialMedia, darkThemeEnabled } = store.AppStaticConfigStore

  const onPressLogout = useCallback(async () => {
    await store.AuthStore.logout()
  }, [])

  const onPressNavigateToScreen = useCallback((screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }, [])

  const handleOnPress = (item) => {
    trackEventCleverTap(`social_media_${item.key}_click`, store.AuthStore.userNickname, store.AuthStore.userId)
    Linking.openURL(item.redirectionUrl)
  }

  const renderSocialMediaIcons = () => {
    return socialMedia.map(item => (
      <TouchableOpacity key={item.key} onPress={() => handleOnPress(item)} style={styles.SocialMediaIconContainer}>
        <CustomImage source={{ uri: item.imageUrl }} style={styles.SocialMediaIcon}/>
      </TouchableOpacity>
    ))
  }

  const sendZoomLogs = async () => {
    try {
      await FileLogger.sendLogFilesByEmail({
        to: 'bhavya.saini@moonshinetechnology.com',
        subject: 'Zoom logs',
        body: 'Zoom logs'
      })
    } catch (e) {
      Alert.alert('Error Message', e.message)
    }

  }

  return (
    <View style={styles.Container}>
      <TouchableOpacity
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        style={styles.UserInfoContainer}
        onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })}
      >
        <IconAvatar style={styles.AvatarImage} icon={avatarImage} />
        <View style={styles.UserDetails}>
          <Text ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>
            {userNickname}
          </Text>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} size={16} color={colors.palette.white} />
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider} />

      <ScrollView {...props}>
        <TouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })}
          style={styles.Button}
        >
          <Icon name={'lobby-drawer-my-profile'} size={20} />
          <Text style={styles.MenuItemText}>My Profile</Text>
        </TouchableOpacity>
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => {
              navigation.dispatch(DrawerActions.closeDrawer())
              navigation.navigate('Cashier')
            }}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-cashier'} size={20} />
            <Text style={styles.MenuItemText}>Cashier</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('CashierOffers')}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-promotion'} size={20} />
            <Text style={styles.MenuItemText}>Deposit Offers</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && rewardsEnabled && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('Rewards')}
            style={styles.Button}
          >
            <Icon name={'footer-rewards-inactive'} size={20} />
            <Text style={styles.MenuItemText}>Rewards 2.0</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('DrawerMyCareer')}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-my-career'} size={20} />
            <Text style={styles.MenuItemText}>My Career</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('CashierTransactions')}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-my-transactions'} size={20} />
            <Text style={styles.MenuItemText}>My Transactions</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('DrawerMyTickets')}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-my-tickets'} size={20} />
            <Text style={styles.MenuItemText}>My Tickets</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })}
            style={styles.Button}
          >
            <Icon name={'lobby-drawer-leaderboard'} size={20} />
            <Text style={styles.MenuItemText}>Leaderboards</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('DrawerHandHistory')}
            style={styles.Button}
          >
            <HandHistoryIcon />
            <Text style={styles.MenuItemText}>Hand History</Text>
          </TouchableOpacity>
        )}
        {Device.isFull && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => navigation.navigate('BrowserView', {
              uri: config.BAAZI_FAIR_PLAY,
              title: 'Baazi Fair Play',
              showHeader: false,
            })}
            style={styles.Button}>
            <Icon name={'fair-play'} size={20} />
            <Text style={styles.MenuItemText}>Baazi Fair Play</Text>
          </TouchableOpacity>
        )}
        {!Device.isRelease && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('AppSettings')}
            style={styles.Button}
          >
            <Icon name={'more-terms'} size={20} />
            <Text style={styles.MenuItemText}>{'App Settings'}</Text>
          </TouchableOpacity>
        )}
        {!Device.isRelease && <TouchableOpacity
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          onPress={sendZoomLogs}
          style={styles.Button}
        >
          <Icon name={'more-terms'} size={20} />
          <Text style={styles.MenuItemText}>{'Send Zoom Logs'}</Text>
        </TouchableOpacity>}
        {Device.isFree && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', {
                uri: config.HOW_TO_PLAY_POKER,
                title: 'How To Play Poker',
              })
            }
            style={styles.Button}
          >
            <Icon name={'table-hands'} size={20} />
            <Text style={styles.MenuItemText}>How To Play Poker</Text>
          </TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() =>
              onPressNavigateToScreen('BrowserView', {
                uri: config.TERMS_OF_USE_FREE,
                title: 'Terms of Use',
              })
            }
            style={styles.Button}
          >
            <Icon name={'more-terms'} size={20} />
            <Text style={styles.MenuItemText}>Terms of Use</Text>
          </TouchableOpacity>
        )}
        {!Device.isRelease && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={store.AppStaticConfigStore.toggleRewards}
            style={styles.Button}
          >
            <Icon name={'more-terms'} size={20} />
            <Text style={styles.MenuItemText}>{rewardsEnabled ? 'Disable Rewards' : 'Enable Rewards'}</Text>
          </TouchableOpacity>
        )}
        {!Device.isRelease && (
          <TouchableOpacity
            activeOpacity={config.BUTTON_ACTIVE_OPACITY}
            onPress={() => onPressNavigateToScreen('FantasyGameView')}
            style={styles.Button}
          >
            <Icon name={'more-terms'} size={20} />
            <Text style={styles.MenuItemText}>{'Fantasy Cricket'}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onPressLogout} style={styles.Button}>
          <Icon name={'table-drawer-exit'} size={20} />
          <Text style={styles.MenuItemText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
      {socialMedia?.length ? (
        <>
          <Divider style={styles.Divider} />
          <View style={styles.IconContainer}>{renderSocialMediaIcons()}</View>
        </>
      ) : null}
      <TouchableOpacity
        style={styles.HelpContainer}
        activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        onPress={() => {
          const { getProfileQueryString } = store.UserStore
          const queryString = getProfileQueryString()
          navigation.navigate('BrowserView', {
            uri: Device.isFree ? config.SUPPORT_FREE : `${config.HELP_DESK}?${queryString}`,
            title: 'Helpdesk',
            showHeader: false,
          })
        }}
        disabled={Device.isSchool}
      >
        {!Device.isSchool && <View style={styles.HelpIconText}>
          <Icon name={'lobby-drawer-help-desk'} size={20} />
          <Text style={styles.HelpText}>Helpdesk</Text>
          <Icon style={styles.HelpArrow} name={'lobby-drawer-arrow'} size={10} />
        </View>}
        <View style={styles.AppVersionContainer}>
          <Text style={styles.AppVersionText}>Zoom Version: {'UAT26' || getDisplayVersion()}</Text>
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
      </TouchableOpacity>
    </View>
  )
})
