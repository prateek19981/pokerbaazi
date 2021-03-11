import * as React from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerActions, TabActions, useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Device, getDisplayVersion, isHermes, images } from '@utils'
import { Divider } from 'react-native-elements'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { styles } from './lobby-drawer.styles'

// FIXME: Render all these icons using custom font
import HandHistoryIcon from './assets/hand-history.svg'
import { config } from '@config'

import { IconAvatar } from '../../components'
import { Icon } from '@theme'
import { useCallback } from 'react'
import { URL } from '../static-screen-urls'
import { CustomImage } from '../../components/custom-image/custom-image'

const userLevel = images['image_user_level']
const hermesLogo = images['image_hermes_logo']
const iosLogo = images['image_ios_logo']
const androidLogo = images['image_android_logo']
const bug = images['image_bug']

export const LobbyDrawer: React.FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const store = useStores()
  const authDetails = store.AuthDetails
  const navigation = useNavigation()

  const onPressLogout = useCallback(async () => {
    await authDetails.logout()
  }, [])

  const onPressNavigateToScreen = useCallback((screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }, [])

  const jumpToCashier = TabActions.jumpTo('Cashier')

  return (
    <SafeAreaView
      style={styles.Container}
      edges={Device.isIOS ? ['top', 'right', 'left'] : ['top', 'right', 'left']}
    >
      <TouchableOpacity activeOpacity={0.6} style={styles.UserInfoContainer} onPress={() => onPressNavigateToScreen('DrawerMyInfo')}>
        <IconAvatar style={styles.AvatarImage} icon={authDetails.avatarImage}/>
        <View style={styles.UserDetails}>
          <Text style={styles.UserNickname}>{authDetails.userNickname}</Text>
          <View style={styles.UserLevel}>
            <CustomImage style={styles.UserLevelIcon} source={userLevel}/>
            <Text style={styles.UserLevelText}>{authDetails.userLevel}</Text>
          </View>
        </View>
        <View style={styles.ProfileArrow}>
          <Icon name={'lobby-drawer-arrow'} size={16}/>
        </View>
      </TouchableOpacity>

      <Divider style={styles.Divider}/>

      <ScrollView {...props}>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyInfo')} style={styles.Button}><Icon name={'lobby-drawer-my-profile'} size={20}/><Text
          style={styles.MenuItemText}>My Profile</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => { navigation.dispatch(DrawerActions.closeDrawer()); navigation.dispatch(jumpToCashier) }} style={styles.Button}><Icon name={'lobby-drawer-cashier'} size={20}/><Text
          style={styles.MenuItemText}>Cashier</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('CashierOffers')} style={styles.Button}><Icon name={'lobby-drawer-promotion'} size={20}/><Text
          style={styles.MenuItemText}>Promotions & Offers</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('BrowserView', { uri: URL.REWARDS, title: 'Rewards' })} style={styles.Button}><Icon name={'lobby-drawer-rewards'} size={20}/><Text
          style={styles.MenuItemText}>Rewards</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyCareer')} style={styles.Button}><Icon name={'lobby-drawer-my-career'} size={20}/><Text
          style={styles.MenuItemText}>My Career</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('CashierTransactions')} style={styles.Button}><Icon name={'lobby-drawer-my-transactions'} size={20}/><Text
          style={styles.MenuItemText}>My Transactions</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerMyTickets')} style={styles.Button}><Icon name={'lobby-drawer-my-tickets'} size={20}/><Text
          style={styles.MenuItemText}>My Tickets</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('TournamentLeaderboard')} style={styles.Button}><Icon name={'lobby-drawer-leaderboard'} size={20}/><Text
          style={styles.MenuItemText}>Leaderboards</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={() => onPressNavigateToScreen('DrawerHandHistory')} style={styles.Button}><HandHistoryIcon/><Text
          style={styles.MenuItemText}>Hand History</Text></TouchableOpacity>
        <TouchableOpacity activeOpacity={0.6} onPress={onPressLogout} style={styles.Button}><Icon name={'table-drawer-exit'} size={20}/><Text
          style={styles.MenuItemText}>Logout</Text></TouchableOpacity>
      </ScrollView>
      <Divider style={styles.Divider}/>
      <TouchableOpacity
        style={styles.HelpContainer}
        activeOpacity={0.6}
        onPress={() => { navigation.navigate('BrowserView', { uri: URL.HELP_DESK, title: 'Helpdesk' }) }}
      >
        <View style={styles.HelpIconText}>
          <Icon name={'lobby-drawer-help-desk'} size={20}/>
          <Text style={styles.HelpText}>Helpdesk</Text>
          <Icon style={styles.HelpArrow} name={'lobby-drawer-arrow'} size={10}/>
        </View>
        <View style={styles.AppVersionContainer}>
          <Text style={styles.AppVersionText}>App Version: {getDisplayVersion()}</Text>
          { Device.isIOS && <CustomImage style={styles.AppVersionLogo} source={iosLogo}/> }
          { Device.isAndroid && <CustomImage style={styles.AppVersionLogo} source={androidLogo}/> }
          { isHermes && <CustomImage style={styles.AppVersionLogo} source={hermesLogo}/> }
          { !Device.isRelease && <CustomImage style={styles.AppVersionLogo} source={bug}/> }
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  )
})
