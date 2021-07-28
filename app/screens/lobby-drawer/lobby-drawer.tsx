import React, { useCallback } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { Divider, IconAvatar, CustomImage } from '@components'
import { useStores } from '@models'
import { Device, getDisplayVersion, images, isHermes } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'

import HandHistoryIcon from './assets/hand-history.svg'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { styles } from './lobby-drawer.styles'

export const LobbyDrawer: React.FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const store = useStores()
  const authDetails = store.AuthStore
  const navigation = useNavigation()

  const onPressLogout = useCallback(async () => {
    await authDetails.logout()
  }, [])

  const onPressNavigateToScreen = useCallback((screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }, [])

  return (
    <View style={styles.Container}>
      <TouchableOpacity activeOpacity={0.6} style={styles.UserInfoContainer} onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage}/>
        <View style={styles.UserDetails}>
          <Text ellipsizeMode={'tail'} numberOfLines={1} style={styles.UserNickname}>{authDetails.userNickname}</Text>
          {/* <View style={styles.UserLevel}> */}
          {/*  <CustomImage style={styles.UserLevelIcon} source={userLevel}/> */}
          {/*  <Text style={styles.UserLevelText}>{authDetails.userLevel}</Text> */}
          {/* </View> */}
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} size={16} color={colors.palette.white}/>
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider}/>

      <ScrollView {...props}>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyInfo', { goBackRoute: null })} style={styles.Button}><Icon name={'lobby-drawer-my-profile'} size={20}/><Text
          style={styles.MenuItemText}>My Profile</Text></TouchableOpacity>
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => { navigation.dispatch(DrawerActions.closeDrawer()); navigation.navigate('Cashier') }} style={styles.Button}><Icon name={'lobby-drawer-cashier'} size={20}/><Text
            style={styles.MenuItemText}>Cashier</Text></TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('CashierOffers')} style={styles.Button}><Icon name={'lobby-drawer-promotion'} size={20}/><Text
            style={styles.MenuItemText}>Deposit Offers</Text></TouchableOpacity>
        )}
        {!Device.isFree && config.LOBBY_REWARDS_CONFIG.rewardsEnabled ? (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('Rewards')} style={styles.Button}><Icon name={'footer-rewards-inactive'} size={20}/>
            <Text style={styles.MenuItemText}>Rewards 2.0</Text>
          </TouchableOpacity>
        ) : !Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} style={styles.Button}><Icon name={'lobby-drawer-rewards'} size={20} />
            <Text style={styles.MenuItemText}>Rewards 2.0</Text>
            <View style={styles.ComingSoonContainer}>
              <Text style={styles.ComingSoonText}>COMING SOON</Text>
            </View>
          </TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyCareer')} style={styles.Button}><Icon name={'lobby-drawer-my-career'} size={20}/><Text
            style={styles.MenuItemText}>My Career</Text></TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('CashierTransactions')} style={styles.Button}><Icon name={'lobby-drawer-my-transactions'} size={20}/><Text
            style={styles.MenuItemText}>My Transactions</Text></TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyTickets')} style={styles.Button}><Icon name={'lobby-drawer-my-tickets'} size={20}/><Text
            style={styles.MenuItemText}>My Tickets</Text></TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('Leaderboards', { goBackRoute: null, goBackRouteParams: null })} style={styles.Button}><Icon name={'lobby-drawer-leaderboard'} size={20}/><Text
            style={styles.MenuItemText}>Leaderboards</Text></TouchableOpacity>
        )}
        {!Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerHandHistory')} style={styles.Button}><HandHistoryIcon/><Text
            style={styles.MenuItemText}>Hand History</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER, title: 'How To Play Poker' })} style={styles.Button}><Icon name={'table-hands'} size={20}/><Text
            style={styles.MenuItemText}>How To Play Poker</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.SECURITY_PP, title: 'Security & Privacy Policy' })} style={styles.Button}><Icon name={'more-security'} size={20}/><Text
            style={styles.MenuItemText}>Security & Privacy Policy</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.RNG_CERTIFICATIONS, title: 'RNG Certification' })} style={styles.Button}><Icon name={'more-certification'} size={20}/><Text
            style={styles.MenuItemText}>RNG Certification</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.JOBS, title: 'Jobs' })} style={styles.Button}><Icon name={'more-jobs'} size={20}/><Text
            style={styles.MenuItemText}>Careers</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.ABOUT_US, title: 'About Us (Baazi Games)' })} style={styles.Button}><Icon name={'more-about'} size={20}/><Text
            style={styles.MenuItemText}>About Us (Baazi Games)</Text></TouchableOpacity>
        )}
        {Device.isFree && (
          <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: config.STATIC_SCREENS.TERMS_OF_USE, title: 'Terms of Use' })} style={styles.Button}><Icon name={'more-terms'} size={20}/><Text
            style={styles.MenuItemText}>Terms of Use</Text></TouchableOpacity>
        )}
        <TouchableOpacity activeOpacity={0.6} onPress={onPressLogout} style={styles.Button}><Icon name={'table-drawer-exit'} size={20}/><Text
          style={styles.MenuItemText}>Logout</Text></TouchableOpacity>
      </ScrollView>
      <Divider style={styles.Divider}/>
      <TouchableOpacity
        style={styles.HelpContainer}
        activeOpacity={0.6}
        onPress={() => { navigation.navigate('BrowserView', { uri: config.STATIC_SCREENS.HELP_DESK, title: 'Helpdesk' }) }}
      >
        <View style={styles.HelpIconText}>
          <Icon name={'lobby-drawer-help-desk'} size={20}/>
          <Text style={styles.HelpText}>Helpdesk</Text>
          <Icon style={styles.HelpArrow} name={'lobby-drawer-arrow'} size={10}/>
        </View>
        <View style={styles.AppVersionContainer}>
          <Text style={styles.AppVersionText}>App Version: {getDisplayVersion()}</Text>
          { Device.isIOS && <CustomImage style={styles.AppVersionLogo} source={images['image_ios_logo']}/> }
          { Device.isAndroid && <CustomImage style={styles.AppVersionLogo} source={images['image_android_logo']}/> }
          { isHermes && <CustomImage style={styles.AppVersionLogo} source={images['image_hermes_logo']}/> }
          { !Device.isRelease && <CustomImage style={styles.AppVersionLogo} source={images['image_bug']}/> }
        </View>
      </TouchableOpacity>
    </View>
  )
})
