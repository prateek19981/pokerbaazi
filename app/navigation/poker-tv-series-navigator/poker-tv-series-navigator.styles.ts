import { StyleSheet, ViewStyle } from 'react-native'
import { palette } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { TAB_BAR_TABS_HEIGHT } from './components'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    flex: 1,
    backgroundColor: palette.black0F
  } as ViewStyle,

  NavigatorTabbarMargin: {
    flex: 1,
    marginTop: TAB_BAR_TABS_HEIGHT
  } as ViewStyle,

  TitleStyle: {
    fontSize: 16,
    color: palette.white
  } as ViewStyle,

  HeaderContainerStyle: {
    backgroundColor: palette.black00
  } as ViewStyle
})

export const TabBarOptions: BottomTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  lazy: true,
  headerShown: false,
  unmountOnBlur: true
}
