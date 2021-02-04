import { NativeStackNavigationOptions } from 'react-native-screens/native-stack'
import { StyleProp, ViewStyle } from 'react-native'
import { DrawerContentOptions } from '@react-navigation/drawer/src/types'
import { BottomTabBarOptions } from '@react-navigation/bottom-tabs/src/types'
import { Device } from '@utils'
import { colors } from '@theme'

export const mainScreenConfig: NativeStackNavigationOptions = {
  stackAnimation: Device.isIOS ? 'default' : 'fade',
}

export const fadeScreenConfig: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
}

export const baseModalConfig: NativeStackNavigationOptions = {
  stackPresentation: Device.isIOS ? 'modal' : 'push',
  stackAnimation: Device.isIOS ? 'default' : 'fade',
  contentStyle: { backgroundColor: 'transparent' },
}

export const fadeModalConfig: NativeStackNavigationOptions = {
  stackAnimation: 'fade',
  stackPresentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
}

export const drawerStyle: StyleProp<ViewStyle> = {
  width: Device.screenWidth * 0.8,
}

export const drawerContentOptions: DrawerContentOptions = {
  labelStyle: { fontSize: 14, color: colors.palette.black },
  activeTintColor: colors.palette.pinkE9,
}

export const tabBarOptions: BottomTabBarOptions = {
  // We hide action bar on Android, but our bottom tabs is thinking that
  // action bar is still there, so we need to suppress notches on Android.
  // We can also use <SafeAreaView> wrapper around <LobbyTabs.Navigator>,
  // as recommended here:
  safeAreaInsets: { bottom: Device.isIOS ? null : 10 },
  activeTintColor: colors.palette.blue04,
  inactiveTintColor: colors.palette.gray,
  allowFontScaling: false,
  showLabel: false,
  adaptive: false,
  tabStyle: { height: 55 },
  iconStyle: {},
  labelStyle: { fontSize: 10, lineHeight: 20 },
  style: { justifyContent: 'flex-start' },
}
