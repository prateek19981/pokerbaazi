import * as React from 'react'
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { DrawerContentScrollView } from '@react-navigation/drawer'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'
import { Device, getVersion, getVersionFlags } from '../../utils'
import { Divider } from 'react-native-elements'

import { LobbyDrawerProps } from './lobby-drawer.props'
import { styles } from './lobby-drawer.styles'

// TODO: Render all these icons using custom font
import MyProfileIcon from './assets/my-profile.svg'
import CashierIcon from './assets/cashier.svg'
import PromotionsIcon from './assets/promotions.svg'
import RewardsIcon from './assets/rewards.svg'
import MyCareerIcon from './assets/my-career.svg'
import MyTransactionsIcon from './assets/my-transactions.svg'
import MyTicketsIcon from './assets/my-tickets.svg'
import LeaderboardsIcon from './assets/leaderboards.svg'
import HandHistoryIcon from './assets/hand-history.svg'
import HelpDeskIcon from './assets/help-desk.svg'
import ArrowIcon from './assets/arrow.svg'
import env from '@config/env'

import { IconAvatar } from '../../components'
import { useEffect } from 'react'

export const LobbyDrawer: React.FunctionComponent<LobbyDrawerProps> = observer((props) => {
  const rootStore = useStores()
  const navigation = useNavigation()

  const onPressLogout = () => {
    navigation.dispatch(DrawerActions.closeDrawer())
    rootStore.logout()
  }

  const onPressNavigateToScreen = (screen = null, params = {}) => {
    navigation.dispatch(DrawerActions.closeDrawer())
    screen && navigation.navigate(screen, params)
  }

  // useEffect(() => {
  //   console.log('rootStore', rootStore)
  // })

  return (
    <SafeAreaView
      style={styles.Wrapper}
      edges={Device.isIOS ? ['right', 'bottom', 'left'] : ['right', 'left']}
    >
      <DrawerContentScrollView {...props}>

        <TouchableOpacity style={styles.UserInfoContainer} onPress={() => {}}>
          <IconAvatar style={styles.AvatarImage} icon={rootStore.UserInfoStore.avatarImage}/>
          <View style={styles.UserDetails}>
            <Text style={styles.UserNickname}>
              {rootStore.UserInfoStore.userNickname}
            </Text>
            <View style={styles.UserLevel}>
              <Image style={styles.UserLevelIcon} source={require('./assets/user-level.png')}/>
              <Text style={styles.UserLevelText}>{rootStore.UserInfoStore.userLevel}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </TouchableOpacity>

        <Divider/>

        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><MyProfileIcon/><Text style={styles.MenuItemText}>My Profile</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><CashierIcon/><Text style={styles.MenuItemText}>Cashier</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><PromotionsIcon/><Text style={styles.MenuItemText}>Promotions & Offers</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><RewardsIcon/><Text style={styles.MenuItemText}>Rewards</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><MyCareerIcon/><Text style={styles.MenuItemText}>My Career</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><MyTransactionsIcon/><Text style={styles.MenuItemText}>My Transactions</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><MyTicketsIcon/><Text style={styles.MenuItemText}>My Tickets</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><LeaderboardsIcon/><Text style={styles.MenuItemText}>Leaderboards</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => onPressNavigateToScreen()} style={styles.Button}><HandHistoryIcon/><Text style={styles.MenuItemText}>Hand History</Text></TouchableOpacity>
        <TouchableOpacity onPress={onPressLogout} style={styles.Button}><HandHistoryIcon/><Text style={styles.MenuItemText}>Logout</Text></TouchableOpacity>

        <Divider/>
        {env.IS_RELEASE ? (
          <View style={styles.HelpContainer}>
            <View style={styles.HelpIconText}>
              <HelpDeskIcon/>
              <Text style={styles.HelpText}>Helpdesk</Text>
              <ArrowIcon style={styles.HelpArrow} width={10} height={10}/>
            </View>
            <Text style={styles.AppVersionText}>
             App Version: {getVersion(true)}
            </Text>
          </View>
        ) : (
          <TouchableOpacity style={[styles.HelpContainer, styles.HelpContainerDebag]} onPress={() => navigation.navigate('AppDebug')}>
            <View style={styles.HelpIconText}>
              <Image style={styles.BugIcon} source={require('./assets/bug.png')} />
              <Text style={styles.HelpText}>Debug screen </Text>
              <ArrowIcon style={styles.HelpArrow} width={10} height={10}/>
            </View>
            <Text style={styles.AppVersionText}>
              Version: {getVersion(true)}
            </Text>
            <Text style={styles.AppVersionText}>
              Flags: {getVersionFlags()}
            </Text>
          </TouchableOpacity>
        )}

      </DrawerContentScrollView>

    </SafeAreaView>
  )
})
