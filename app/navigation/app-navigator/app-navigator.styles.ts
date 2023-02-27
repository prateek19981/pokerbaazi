import { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

export const mainScreenConfig: NativeStackNavigationOptions = {
  animation: Device.isIOS ? 'default' : 'fade',
}

export const fadeScreenConfig: NativeStackNavigationOptions = {
  animation: 'fade',
}

export const disableGestureConfig: NativeStackNavigationOptions = {
  gestureEnabled: false
}

export const baseModalConfig: NativeStackNavigationOptions =
  Device.isAndroid
    ? mainScreenConfig
    : {
        presentation: 'modal',
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
      }

export const fadeModalConfig: NativeStackNavigationOptions = {
  animation: 'none',
  presentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  headerShown: false,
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

export const safeAreaInsets = { bottom: Device.isIOS ? null : 10 }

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

export const NpsIconContainer: ViewStyle = { marginBottom: 15 * Device.tableScale }
export const NpsBackgroundImage: ViewStyle = { width: 72, height: 72 }
export const MedalAnimation: ViewStyle = { width: 72, height: 72, marginTop: -5 }
