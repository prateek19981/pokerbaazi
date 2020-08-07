import * as React from 'react'
import { Image, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'

import { CarouselScreen } from '../index'
import { LobbyDrawerProps } from './lobby-drawer.props'
import styles from './lobby-drawer.styles'
import { colors } from '../../../app/theme'
import images from './assets'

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

const onPressLogout = () => {
  console.warn('on press logout')
}

const getUserAvatarSource = themeEngineObject => {
  let source = images.avatar1
  if (themeEngineObject) {
    const imageNumber = themeEngineObject.avatarImage
    const indexAvatar = imageNumber % 9
    source = images[`avatar${indexAvatar || 1}`]
  }
  return source
}

const CustomDrawerContent = (props) => {
  const version = '1.0' // TODO: need add current version app

  return (
    <SafeAreaView edges={Platform.OS === 'ios' ? ['right', 'bottom', 'left'] : ['right', 'left']}
      style={styles.Wrapper}>
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.UserInfoContainer}>
          <Image
            style={styles.UserAvatar}
            source={getUserAvatarSource(1)}
          />
          <View style={styles.UserNickname}>
            <Text>{'username'}</Text>
            <View style={styles.UserLevelText}>
              <Image style={styles.UserLevelIcon} source={images.userLevel}/>
              <Text style={styles.UserLevelText}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon/>
          </View>
        </View>
        <View style={styles.LineWithMargin}/>
        <ScrollView>
          <View>
            <TouchableOpacity
              style={styles.MenuItem}
              onPress={() => console.warn('navigate to start')}
            >
              <MyProfileIcon/>
              <Text style={styles.MenuItemText}>My Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <CashierIcon/>
              <Text style={styles.MenuItemText}>Cashier</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <PromotionsIcon/>
              <Text style={styles.MenuItemText}>Promotions & Offers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <RewardsIcon/>
              <Text style={styles.MenuItemText}>Rewards</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <MyCareerIcon/>
              <Text style={styles.MenuItemText}>My Career</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <MyTransactionsIcon/>
              <Text style={styles.MenuItemText}>My Transactions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <MyTicketsIcon/>
              <Text style={styles.MenuItemText}>My Tickets</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <LeaderboardsIcon/>
              <Text style={styles.MenuItemText}>Leaderboards</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.MenuItem}>
              <HandHistoryIcon/>
              <Text style={styles.MenuItemText}>Hand History</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onPressLogout}
              style={styles.LastDrawerIconTextContainer}
            >
              <HandHistoryIcon/>
              <Text style={styles.MenuItemText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <View style={styles.Line}/>
        <View style={styles.HelpContainer}>
          <View style={styles.HelpIconText}>
            <HelpDeskIcon/>
            <Text style={styles.HelpText}>Helpdesk</Text>
            <ArrowIcon style={styles.HelpArrow}/>
          </View>
          <Text style={styles.AppVersionText}>
            App Version: {Platform.OS}-{version}
          </Text>
        </View>
      </DrawerContentScrollView>
    </SafeAreaView>
  )
}

const Drawer = createDrawerNavigator()

export const LobbyDrawer: React.FunctionComponent<LobbyDrawerProps> = () => {
  return (
    <Drawer.Navigator
      drawerStyle={styles.DrawerStyle}
      drawerContentOptions={{
        activeTintColor: colors.palette.pinkE9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="lobby-drawer" component={CarouselScreen}/>
    </Drawer.Navigator>
  )
}
