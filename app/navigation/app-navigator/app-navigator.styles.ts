import { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import { StyleProp, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { DrawerNavigationOptions } from '@react-navigation/drawer'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

export const mainScreenConfig: NativeStackNavigationOptions = {
  animation: Device.isIOS ? 'default' : 'fade',
}

export const modalConfig: NativeStackNavigationOptions = {
  animation: Device.isIOS ? 'slide_from_bottom' : 'default',
  presentation: Device.isIOS ? 'modal' : 'push',
  stackAnimation: Device.isIOS ? 'default' : 'fade',
  headerShown: false,
  contentStyle: { backgroundColor: 'transparent' },
}

export const fadeScreenConfig: NativeStackNavigationOptions = {
  animation: 'fade',
}

export const baseModalConfig: NativeStackNavigationOptions = {
  presentation: Device.isIOS ? 'modal' : 'push',
  stackAnimation: Device.isIOS ? 'default' : 'fade',
  headerShown: false,
  contentStyle: { backgroundColor: 'transparent' },
}

export const fadeModalConfig: NativeStackNavigationOptions = {
  animation: 'none',
  presentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  headerShown: false,
}

export const drawerStyle: StyleProp<ViewStyle> = {
  width: Device.screenWidth * 0.8,
}

export const drawerContentOptions: DrawerNavigationOptions = {
  headerShown: false,
  drawerType: 'front',
}

export const drawerScreenOptions = {
  drawerLabelStyle: { fontSize: 14, color: colors.palette.black },
  drawerActiveTintColor: colors.palette.pinkE9,
}

export const tabBarOptions: BottomTabNavigationOptions = {
  // We hide action bar on Android, but our bottom tabs is thinking that
  // action bar is still there, so we need to suppress notches on Android.
  // We can also use <SafeAreaView> wrapper around <LobbyTabs.Navigator>,
  // as recommended here:
  tabBarActiveTintColor: colors.palette.blue04,
  tabBarInactiveTintColor: colors.palette.gray,
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  // tabBarAdaptive: false,
  tabBarStyle: { justifyContent: 'flex-start', position: 'absolute' },
  lazy: true,
  headerShown: false,
  tabBarItemStyle: { height: 45 },
}

export const schoolTabBarOptions: BottomTabNavigationOptions = {
  // We hide action bar on Android, but our bottom tabs is thinking that
  // action bar is still there, so we need to suppress notches on Android.
  // We can also use <SafeAreaView> wrapper around <LobbyTabs.Navigator>,
  // as recommended here:
  tabBarActiveTintColor: colors.palette.blue04,
  tabBarInactiveTintColor: colors.palette.gray,
  tabBarAllowFontScaling: false,
  // tabBarAdaptive: false,
  tabBarStyle: { justifyContent: 'flex-start' },
  lazy: true,
  headerShown: false,
  tabBarItemStyle: { height: 45 },
}

export const rewardsTab: ViewStyle = { ...StyleSheet.absoluteFillObject, top: 18, left: 15 }
export const tabBarLabelStyle: TextStyle = {
  fontSize: 10,
  fontFamily: fonts.regular,
}
export const tabBarNudgeViewStyle: ViewStyle = {
  width: 8,
  height: 8,
  borderRadius: 10,
  backgroundColor: 'red',
  position: 'absolute',
  top: -3,
  right: -10,
}
export const safeAreaInsets = { bottom: Device.isIOS ? null : 10 }
export const iconBrightness: ViewStyle = {
  position: 'absolute',
  height: 22,
  width: 22,
  backgroundColor: '#fff',
  opacity: 0.1,
  borderRadius: 50,
}
export const rewardIcon: ViewStyle = {
  position: 'absolute',
  height: 35,
  width: 10,
  backgroundColor: '#ffffff50',
  top: -6,
  borderRadius: 5,
}

export const tabBarBlurView: ViewStyle = {
  height: 100,
}

export const tabBarNormalView: ViewStyle = {
  height: 100,
  opacity: 0.95,
}

export const schoolFreeGames: ViewStyle = {
  borderRadius: 50,
  width: 100,
  height: 100,
  justifyContent: 'center',
  paddingBottom: 30,
  marginBottom: -10,
  alignItems: 'center'
}

export const schoolFreeGamesLottie = {
  width: 120,
  height: 120
}
