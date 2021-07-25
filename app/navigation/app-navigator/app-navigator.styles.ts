import { NativeStackNavigationOptions } from 'react-native-screens/native-stack'
import { StyleProp, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { DrawerNavigationOptions } from '@react-navigation/drawer'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

export const mainScreenConfig: NativeStackNavigationOptions = {
  stackAnimation: Device.isIOS ? 'default' : 'fade',
}

export const fadeScreenConfig: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
}

export const baseModalConfig: NativeStackNavigationOptions = {
  stackPresentation: Device.isIOS ? 'modal' : 'push',
  stackAnimation: Device.isIOS ? 'default' : 'fade',
  headerShown: Device.isIOS ? undefined : false,
  contentStyle: { backgroundColor: 'transparent' }
}

export const fadeModalConfig: NativeStackNavigationOptions = {
  stackAnimation: 'none',
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  headerShown: Device.isIOS ? undefined : false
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
  tabBarAdaptive: false,
  tabBarStyle: { justifyContent: 'flex-start' },
  lazy: true,
  headerShown: false,
  tabBarItemStyle: { height: 45 }
}

export const rewardsTab: ViewStyle = { ...StyleSheet.absoluteFillObject, top: 18, left: 15 }
export const tabBarLabelStyle: TextStyle = { fontSize: 10 }
export const safeAreaInsets = { bottom: Device.isIOS ? null : 10 }
