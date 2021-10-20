import { StyleSheet, ViewStyle } from 'react-native'
import { RAF_COMPONENT_HEIGHT } from '@constants'

export const styles = StyleSheet.create({
  ActiveTab: {
    display: 'flex',
    height: RAF_COMPONENT_HEIGHT
  } as ViewStyle,

  InactiveTab: {
    display: 'none',
    height: RAF_COMPONENT_HEIGHT
  } as ViewStyle

})
