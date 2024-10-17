import { NativeStackNavigationOptions } from '@react-navigation/native-stack'
import { Device } from '@utils'
import { colors } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

export const mainScreenConfig: NativeStackNavigationOptions = {
  animation: Device.isIOS ? 'simple_push' : 'none',
  animationDuration: 200,
}
export const shuffledScreenConfig: NativeStackNavigationOptions = {
  gestureEnabled: false,
  animation: 'slide_from_bottom'
}

export const fadeScreenConfig: NativeStackNavigationOptions = {
  animation: 'fade',
}

export const disableGestureConfig: NativeStackNavigationOptions = {
  gestureEnabled: false
}

export const fromBottomScreenConfig: NativeStackNavigationOptions = {
  animation: 'slide_from_bottom'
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
  animation: 'fade',
  presentation: 'transparentModal',
  contentStyle: { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  headerShown: false,
  animationDuration: 0,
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

export const safeAreaInsets = Device.isIOS ? { } : { bottom: 10 }
