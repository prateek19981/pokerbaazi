import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { POKER_TV_TAB_HEIGHT } from './components'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    backgroundColor: colors.palette.blue01F,
    paddingTop: POKER_TV_TAB_HEIGHT,
  } as ViewStyle,
})

export const TabBarOptions: BottomTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  lazy: true,
  headerShown: false,
  unmountOnBlur: true,
}
