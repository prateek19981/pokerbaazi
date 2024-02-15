import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'
import { HEADER_HEIGHT } from '@components'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    backgroundColor: colors.palette.blue01F,
  } as ViewStyle,
})

export const TabBarOptions: BottomTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  lazy: true,
  headerShown: false,
  unmountOnBlur: true,
}
