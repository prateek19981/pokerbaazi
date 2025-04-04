import { StyleSheet, ViewStyle } from 'react-native'
import { palette } from '@theme'
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs'

export const styles = StyleSheet.create({
  SceneContainerStyle: {
    flex: 1,
    backgroundColor: palette.black0F
  } as ViewStyle
})

export const TabBarOptions: BottomTabNavigationOptions = {
  tabBarAllowFontScaling: false,
  tabBarShowLabel: false,
  lazy: true,
  headerShown: false,
  unmountOnBlur: true
}
