import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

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
