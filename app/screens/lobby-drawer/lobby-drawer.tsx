import * as React from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView, Platform } from 'react-native'
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer'
import { SafeAreaView } from 'react-native-safe-area-context'

import { CarouselScreen } from '..'
import { LobbyDrawerProps } from './lobby-drawer.props'
import styles from './lobby-drawer.styles'
import { palette } from "../../theme/palette"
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

const CustomDrawerContent = (props) => {
  const version = '1.0' // TODO: need add current version app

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

  return (
    <SafeAreaView edges={Platform.OS === 'ios' ? ['right', 'bottom', 'left'] : ['right', 'left']} style={styles.Wrapper}>
      <DrawerContentScrollView contentContainerStyle={styles.ContentContainer} {...props}>
        <View style={styles.ParentContainer}>
          <Image
            style={styles.UserAvatar}
            source={getUserAvatarSource(1)}
          />
          <View style={styles.UserNameContainer}>
            <Text>{'username'}</Text>
            <View style={styles.UserLevelImageTextContainer}>
              <Image style={styles.UserLevelImage} source={images.userLevel} />
              <Text style={styles.UserLevel}>{'userLevelDrawer'}</Text>
            </View>
          </View>
          <View style={styles.ProfileArrow}>
            <ArrowIcon />
          </View>
        </View>
        <View style={styles.LineWithMargin} />
        <ScrollView>
          <View>
            <TouchableOpacity
              style={styles.DrawerIconTextContainer}
              onPress={() => console.warn('navigate to start')}
            >
              <MyProfileIcon />
              <Text style={styles.DrawerListText}>My Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <CashierIcon />
              <Text style={styles.DrawerListText}>Cashier</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <PromotionsIcon />
              <Text style={styles.DrawerListText}>Promotions & Offers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <RewardsIcon />
              <Text style={styles.DrawerListText}>Rewards</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <MyCareerIcon />
              <Text style={styles.DrawerListText}>My Career</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <MyTransactionsIcon />
              <Text style={styles.DrawerListText}>My Transactions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <MyTicketsIcon />
              <Text style={styles.DrawerListText}>My Tickets</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <LeaderboardsIcon />
              <Text style={styles.DrawerListText}>Leaderboards</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.DrawerIconTextContainer}>
              <HandHistoryIcon />
              <Text style={styles.DrawerListText}>Hand History</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onPressLogout}
              style={[styles.DrawerIconTextContainer, { paddingBottom: 31 }]}
            >
              <HandHistoryIcon />
              <Text style={styles.DrawerListText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <View style={styles.Line} />
        <View style={styles.HelpContainer}>
          <View style={styles.HelpIconText}>
            <HelpDeskIcon />
            <Text style={styles.HelpText}>Helpdesk</Text>
            <ArrowIcon style={styles.HelpArrow} />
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
        activeTintColor: palette.pink_E9,
        labelStyle: styles.LabelStyle,
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="lobby-drawer" component={CarouselScreen} />
    </Drawer.Navigator>
  )
}
