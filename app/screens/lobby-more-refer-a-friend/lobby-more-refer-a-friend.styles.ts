import { StyleSheet, ViewStyle } from 'react-native'
import { RAF_COMPONENT_HEIGHT } from '@constants'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ActiveTab: {
    flex: 1,
  } as ViewStyle,

  InactiveTab: {
    display: 'none',
    height: RAF_COMPONENT_HEIGHT
  } as ViewStyle,

  Container: {
    flexGrow: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle

})
