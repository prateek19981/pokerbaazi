import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.greyF2,
    flex: 1,
  } as ViewStyle,
  Primary: {
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  } as ViewStyle,
  NavigatorContainer: {
    flex: 1,
    height: 43,
  } as ViewStyle,
})
